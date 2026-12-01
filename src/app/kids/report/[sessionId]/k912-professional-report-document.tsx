"use client";

import { useLocale } from "@/components/locale";
import { assembleK912ReportChapters } from "@/data/kids/report/k912/assembly";
import { ReportNavigation, ReportPrintButton } from "@/components/report";
import { assembleK912Content1025 } from "@/data/kids/report/k912-1025/runtime-assembly";
import group01Tables from "@/data/kids/report/k912-1025/group01-restored-tables.json";
import { K912_DOMAIN_LABELS } from "@/data/kids/report/k912/types";
import type { GeneratedK912ProfessionalReport } from "@/data/kids/report/k912/generator";

const TABLE_OF_CONTENTS_ID =
  "k912-professional-report-table-of-contents";

type K9121025DisplayBlock =
  | { kind: "paragraph" | "heading" | "item"; text: string }
  | { kind: "table"; rows: string[][] };

// Tables are reconstructed from this group's exact authoritative text, never Group01 cells.
function restoreK9121025ChapterTables(group: string, chapter: number, paragraphs: readonly string[]): K9121025DisplayBlock[] {
  const definitions = group === "01"
    ? group01Tables.tables.filter(t => Number(t.chapter) === chapter).map(t => ({ lines: t.sourceLines, rows: t.rows }))
    : (() => {
      const headers: Record<number, { cells: string[]; rowCount: number }> = {
        3: { cells: ["日常体验", "可持续的爱好", "开放项目与进一步探索"], rowCount: 2 },
        4: { cells: ["活动资源", "对应过程", "推荐理由与观察目标"], rowCount: 4 },
        5: { cells: ["时间阶段", "家长提供的选择", "可观察的过程"], rowCount: 5 },
      };
      const def = headers[chapter];
      if (!def) return [];
      const found: { lines: string[]; rows: string[][] }[] = [];
      paragraphs.forEach((_, i) => {
        if (!def.cells.every((cell, offset) => paragraphs[i + offset] === cell)) return;
        const lines = paragraphs.slice(i, i + def.cells.length * def.rowCount);
        if (lines.length !== def.cells.length * def.rowCount || lines.some(line => !line.trim())) throw new Error(`Group ${group}: incomplete table in chapter ${chapter}`);
        const rows = Array.from({ length: def.rowCount }, (_, row) => lines.slice(row * def.cells.length, (row + 1) * def.cells.length));
        found.push({ lines, rows });
      });
      if (found.length !== (chapter === 3 ? 2 : 1)) throw new Error(`Group ${group}: missing source table in chapter ${chapter}`);
      return found;
    })();
  const matches = new Map<number, { lines: readonly string[]; rows: string[][] }>();
  for (const definition of definitions) {
    const positions: number[] = [];
    for (let i = 0; i <= paragraphs.length - definition.lines.length; i++) {
      if (definition.lines.every((line, j) => line === paragraphs[i + j])) positions.push(i);
    }
    if (positions.length !== 1) throw new Error(`Group ${group}: table in chapter ${chapter} requires one exact match, got ${positions.length}`);
    const index = positions[0];
    for (const [other, table] of matches) if (index < other + table.lines.length && other < index + definition.lines.length) throw new Error(`Group ${group}: overlapping tables`);
    matches.set(index, definition);
  }
  const blocks: K9121025DisplayBlock[] = [];
  for (let i = 0; i < paragraphs.length;) {
    const table = matches.get(i);
    if (table) { blocks.push({ kind: "table", rows: table.rows }); i += table.lines.length; }
    else { blocks.push({ kind: "paragraph", text: paragraphs[i++] }); }
  }
  return blocks;
}

// Only fixed diagnostic codes may cross the error boundary. Never log the error itself.
function classifyK912AssemblyError(error: unknown): string {
  if (!(error instanceof Error)) return "UNKNOWN_K912_ASSEMBLY_ERROR";
  const message = Object.getOwnPropertyDescriptor(error, "message")?.value;
  if (typeof message !== "string") return "UNKNOWN_K912_ASSEMBLY_ERROR";
  const exact: Readonly<Record<string, string>> = {
    "Missing authoritative K912 report facts": "INVALID_VERIFIED_RESULT",
    "Invalid K912 verified result": "INVALID_VERIFIED_RESULT",
    "K912 ranking does not match scores": "RANKING_MISMATCH",
    "Missing approved K912-1025 report asset": "MISSING_REPORT_ASSET",
    "K912-1025 content is not approved for runtime": "CONTENT_NOT_APPROVED",
    "Unknown K912 Top2 combination": "UNKNOWN_TOP2",
    "K912 group does not match verified Top2": "TOP2_MISMATCH",
    "Invalid K912 score gap": "INVALID_GAP",
    "K912 gap selection mismatch": "GAP_MISMATCH",
    "K912 gap tier does not match verified scores": "GAP_MISMATCH",
    "K912 second/third tie requires separately approved prose": "TIE_PROSE_NOT_APPROVED",
    "K912-1025 eight-chapter structure invalid": "INVALID_CHAPTER_STRUCTURE",
    "Unresolved K912 content token": "INVALID_CONTENT_TOKEN",
    "P1_RESULT must use verified runtime scores": "INVALID_RESULT_SLOT",
  };
  if (Object.prototype.hasOwnProperty.call(exact, message)) return exact[message];
  const patterns: readonly (readonly [RegExp, string])[] = [
    [/^(?:Missing K912-1025 slot|Missing K912 source slot): [A-Z0-9_]+$/, "MISSING_CONTENT_SLOT"],
    [/^(?:Invalid K912 slot|Invalid K912 source slot): [A-Z0-9_]+$/, "INVALID_CONTENT_SLOT"],
    [/^(?:Unknown K912 source marker|K912 marker in wrong chapter|Duplicate K912 source marker|K912 source marker not found): [A-Z0-9_]+$/, "INVALID_CHAPTER_MARKER"],
    [/^Unknown K912 content token: [a-zA-Z0-9_.]+$/, "INVALID_CONTENT_TOKEN"],
    [/^Group (?:0[1-9]|1[0-5]): (?:incomplete table|missing source table) in chapter [1-8]$/, "INVALID_SOURCE_TABLE"],
    [/^Group (?:0[1-9]|1[0-5]): table in chapter [1-8] requires one exact match, got [0-9]+$/, "SOURCE_TABLE_MATCH_FAILED"],
    [/^Group (?:0[1-9]|1[0-5]): overlapping tables$/, "SOURCE_TABLE_OVERLAP"],
  ];
  return patterns.find(([pattern]) => pattern.test(message))?.[1]
    ?? "UNKNOWN_K912_ASSEMBLY_ERROR";
}

function K9121025ReportDocument({ report }: { readonly report: GeneratedK912ProfessionalReport }) {
  const { locale } = useLocale();
  const reportLocale = locale === "zh" ? "zh" : "en";
  const isZh = reportLocale === "zh";
  let assembled: {
    contentVersion: string;
    slots: Readonly<Record<string, string | null>>;
    chapters: readonly { number: number; title: string }[];
  };
  let chapters: { number: number; title: string; displayBlocks: K9121025DisplayBlock[] }[];
  if (isZh) {
    try {
      const chineseReport = assembleK912Content1025(report.facts);
      assembled = chineseReport;
      chapters = chineseReport.chapters.map(chapter => {
        let displayBlocks: K9121025DisplayBlock[];
        try {
          displayBlocks = restoreK9121025ChapterTables(
            chineseReport.group,
            chapter.number,
            chapter.paragraphs,
          );
        } catch {
          // Preserve approved text if table restoration fails.
          console.error("[K912-1025 table]", "TABLE_RESTORATION_FAILED");
          displayBlocks = chapter.paragraphs.map(text => ({
            kind: "paragraph" as const,
            text,
          }));
        }
        return { ...chapter, displayBlocks };
      });
    } catch (error: unknown) {
      console.error("[K912-1025 assembly]", classifyK912AssemblyError(error));
      // Let the existing framework error boundary handle failure; never present legacy
      // content as 1025 or expose source paths, tokens, or session data in an error.
      throw new Error("K912报告暂时无法显示，请稍后重试。");
    }
  } else {
    // Reuse the existing localized assembly; presentation never rewrites report content.
    chapters = assembleK912ReportChapters(report, reportLocale).map((chapter, index) => ({
      number: index + 1,
      title: chapter.title,
      displayBlocks: chapter.sections.flatMap(section => {
        const blocks: K9121025DisplayBlock[] = [];
        if (section.title !== chapter.title) blocks.push({ kind: "heading", text: section.title });
        if (section.blocks.length) {
          for (const block of section.blocks) {
            if (block.title) blocks.push({ kind: "heading", text: block.title });
            blocks.push(...block.paragraphs.map(text => ({ kind: "paragraph" as const, text })));
            blocks.push(...block.items.map(text => ({ kind: "item" as const, text })));
          }
        } else {
          blocks.push(...section.paragraphs.map(text => ({ kind: "paragraph" as const, text })));
        }
        return blocks;
      }),
    }));
    assembled = {
      contentVersion: report.reportVersion,
      chapters,
      slots: { P1_SUMMARY: report.sections[1].paragraphs.map(text => text[reportLocale]).join("\n\n") },
    };
  }
  const { scores, ranking } = report.facts;
  const rankLabel = (domain: (typeof ranking)[number]) => {
    const rank = 1 + ranking.filter(other => scores[other] > scores[domain]).length;
    const tied = ranking.filter(other => scores[other] === scores[domain]).length > 1;
    return isZh ? `${tied ? "并列" : ""}第${rank}位` : `${tied ? "Joint " : ""}${rank}`;
  };
  return (
    <main lang={reportLocale} className="k912-print-layout min-h-screen bg-[#eaf2f9] text-[#213b56]">
      {/* K912_PRINT_LAYOUT_V1 */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 12mm;

            @top-left {
              content: "INNERGEO KIDS";
              color: #164374;
              font-size: 9pt;
              padding-left: 2mm;
              padding-right: 2mm;
              background: #f1f7fc;
              border-bottom: 0.25mm solid #b8d7ec;
            }

            @top-right {
              content: "${isZh ? "K912 儿童兴趣测试报告" : "K912 Interest Exploration Report"}";
              color: #426c90;
              font-size: 8pt;
              padding-left: 2mm;
              padding-right: 2mm;
              background: #f1f7fc;
              border-bottom: 0.25mm solid #b8d7ec;
            }

            @bottom-left {
              content: "${isZh ? "更懂自己，生活更美好。" : "Understand yourself. Live better."}";
              color: #6487a8;
              font-size: 8pt;
              padding-left: 2mm;
              border-top: 0.25mm solid #b8d7ec;
            }

            @bottom-right {
              content: counter(page, decimal-leading-zero);
              color: #164374;
              font-size: 8pt;
              padding-right: 2mm;
              border-top: 0.25mm solid #b8d7ec;
            }
          }

          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }

          .k912-print-layout {
            background: white !important;
            color: #213b56 !important;
          }

          .k912-print-layout > div {
            max-width: none !important;
            padding: 0 !important;
          }

          .k912-print-layout header {
            min-height: 0 !important;
            height: ${isZh ? "255mm" : "auto"} !important;
            margin: 0 !important;
            padding: 18mm !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            break-after: page !important;
            box-sizing: border-box !important;
          }

          .k912-print-layout section {
            margin: 0 0 5mm !important;
            padding: 0 !important;
            border: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            break-before: auto !important;
            break-inside: auto !important;
          }


          .k912-print-layout section h2 {
            font-size: 16pt !important;
            line-height: 1.4 !important;
            margin-bottom: 5mm !important;
            break-after: avoid !important;
          }

          .k912-print-layout section h3 {
            font-size: 11pt !important;
            line-height: 1.4 !important;
            margin-top: 5mm !important;
            margin-bottom: 2mm !important;
            break-after: avoid !important;
          }

          .k912-print-layout section p {
            font-size: 9.5pt !important;
            line-height: 1.55 !important;
            margin: 0 !important;
            orphans: 3;
            widows: 3;
          }

          .k912-print-layout section .space-y-4 {
            row-gap: 2.5mm !important;
          }


          /* K912 GROUP01 / BODY TYPOGRAPHY V1 */
          .k912-print-layout section h2 {
            color: #164374 !important;
            font-weight: 700 !important;
            padding-bottom: 2mm !important;
            border-bottom: 0.3mm solid #c5dcec !important;
          }

          .k912-print-layout section h3 {
            color: #24577f !important;
            font-weight: 650 !important;
          }

          .k912-print-layout section table {
            width: 100% !important;
            border-collapse: collapse !important;
            break-inside: avoid !important;
          }

          .k912-print-layout section thead {
            display: table-header-group;
          }

          .k912-print-layout section tr {
            break-inside: avoid !important;
          }
        }
      `}</style>
      <div className="mx-auto max-w-4xl px-5 py-12">
        <div className="mb-6 print:hidden">
          <ReportPrintButton label={isZh ? "打印 / 保存 PDF" : "Print / Save PDF"} guidance={isZh ? "使用浏览器打印功能打印或保存本报告。" : "Use your browser print function to print or save this report."} />
        </div>
                  {/* K912_G4A_COMPLETE_QA_COVER */}
          <header className="relative mb-10 isolate overflow-hidden rounded-[24px] border border-[#bfd8ec] bg-gradient-to-b from-white via-[#edf7ff] to-[#d9ecfc] p-8 shadow-sm print:break-after-page print:rounded-none print:shadow-none">

            {/* K912 COVER VISUAL: decorative only; no report data */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[230px] overflow-hidden">
              <svg
                viewBox="0 0 900 270"
                preserveAspectRatio="xMidYMid slice"
                className="h-full w-full"
              >
                <defs>
                  <linearGradient id="k912-cover-sky" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="65%" stopColor="#e5f3ff" />
                    <stop offset="100%" stopColor="#b9d9f5" />
                  </linearGradient>
                  <linearGradient id="k912-cover-mountain" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7eafe0" />
                    <stop offset="100%" stopColor="#d8ebfa" />
                  </linearGradient>
                </defs>
                <rect width="900" height="270" fill="url(#k912-cover-sky)" />
                <circle cx="775" cy="56" r="42" fill="#fff8e9" opacity=".75" />
                <path d="M390 250 L590 65 L680 162 L755 50 L900 245 Z"
                      fill="url(#k912-cover-mountain)" />
                <path d="M545 110 L590 65 L624 126 L593 113 L578 128 Z"
                      fill="#ffffff" opacity=".95" />
                <path d="M714 108 L755 50 L805 126 L763 108 L748 120 Z"
                      fill="#ffffff" opacity=".95" />
                <path d="M290 270 L505 150 L645 245 L760 156 L900 260 L900 270 Z"
                      fill="#b8d8f0" opacity=".65" />
                <path d="M0 255 Q220 207 425 258 T900 246 L900 270 L0 270 Z"
                      fill="#e9f5ff" opacity=".8" />
              </svg>
            </div>

            <div className="relative z-10">
              <p className="text-xs font-bold tracking-[0.2em] text-[#547fa5]">
                INNERGEO KIDS · K912
              </p>
              <p className="mt-1 text-xs text-[#547fa5]">
                {isZh ? "更懂自己，生活更美好。" : "Understand yourself. Live better."}
              </p>

              <h1 className="mt-5 text-[27px] font-bold leading-tight text-[#164374]">
                {isZh ? "K912 儿童兴趣测试报告" : "K912 Interest Exploration & Development Guide"}
              </h1>

              <p className="mt-3 border-b border-[#8eb4d1] pb-4 text-sm text-[#426c90]">
                {isZh ? "9–12 岁儿童｜六维兴趣发展与个性化探索分析" : "Ages 9–12 | Parent & Child Professional Report"}
              </p>

              <p className="mt-4 rounded-md bg-[#e7f1fa] px-3 py-2 text-xs font-semibold text-[#29587c]">
                InnerGeo Kids · {assembled.contentVersion}
              </p>

              <p className="mt-4 text-xs leading-6 text-[#456985]">
                {isZh ? <>本报告通过六维兴趣得分、兴趣组合分析与适龄活动建议，
                帮助家长理解孩子当前的活动参与偏好。
                分数不代表智力、能力或未来职业倾向。</> : report.sections[0].paragraphs.map(text => text[reportLocale]).join("\n\n")}
              </p>

              <h2 className="mt-5 text-base font-bold text-[#164374]">
                {isZh ? "当前兴趣概览｜六维结果" : "Six-Domain Interest Profile"}
              </h2>

              <table className="mt-2 w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-[#dceaf6] text-[#164374]">
                    <th className="border border-[#b8d1e5] px-3 py-2 text-left">
                      {isZh ? "兴趣领域" : "Interest Domain"}
                    </th>
                    <th className="border border-[#b8d1e5] px-3 py-2 text-left">
                      {isZh ? "本次得分" : "Score"}
                    </th>
                    <th className="border border-[#b8d1e5] px-3 py-2 text-left">
                      {isZh ? "名次" : "Rank"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ranking.map((domain, index) => (
                    <tr key={domain} className={index % 2 === 0 ? "bg-white/80" : "bg-[#e7f1fa]/80"}>
                      <td className="border border-[#b8d1e5] px-3 py-1.5">
                        {K912_DOMAIN_LABELS[domain][reportLocale]}
                      </td>
                      <td className="border border-[#b8d1e5] px-3 py-1.5">
                        <div className="flex items-center gap-3">
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#dceaf6]">
                            <div
                              className="h-full rounded-full bg-[#398bd2]"
                              style={{
                                width: `${scores[domain as keyof typeof scores]}%`,
                              }}
                            />
                          </div>
                          <span className="w-8 text-right font-semibold text-[#164374]">
                            {Math.round(scores[domain as keyof typeof scores])}
                          </span>
                        </div>
                      </td>
                      <td className="border border-[#b8d1e5] px-3 py-1.5">
                        {rankLabel(domain)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h2 className="mt-5 text-base font-bold text-[#164374]">
                {isZh ? "主要兴趣结构｜个性化摘要" : "Parent & Child Executive Summary"}
              </h2>

              <p className="mt-2 border-l-[3px] border-[#79a9cc] bg-white/80 px-3 py-2 text-xs leading-6 text-[#365a79]">
                {assembled.slots.P1_SUMMARY}
              </p>

              <h2 className="mt-5 text-base font-bold text-[#164374]">
                {isZh ? "报告目录" : "Contents"}
              </h2>

              <nav id={TABLE_OF_CONTENTS_ID} aria-label={isZh ? "K912专业报告目录" : "K912 report contents"} className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2">
                {assembled.chapters.map(chapter => (
                  <a key={chapter.number} href={`#k912-1025-${chapter.number}`} className="text-xs leading-5 text-[#365a79]">
                    {String(chapter.number).padStart(2, "0")} · {chapter.title.replace(/^0[1-8]\s*[｜|]\s*/, "")}
                  </a>
                ))}
              </nav>
            </div>

            <div aria-hidden="true" className="pointer-events-none mt-4 h-16">
              <svg viewBox="0 0 1000 150" preserveAspectRatio="none" className="h-full w-full">
                <path d="M0 135 L150 55 L250 110 L380 15 L540 130 L700 35 L840 120 L1000 55 L1000 150 L0 150Z" fill="#bfd5e8"/>
                <path d="M0 145 L180 105 L350 145 L530 75 L720 140 L1000 100 L1000 150 L0 150Z" fill="#8fb5d2"/>
              </svg>
            </div>
          </header>

{chapters.map((heading) => {
          const blocks = heading.displayBlocks;

          return (
            <section
              key={heading.number}
                id={`k912-1025-${heading.number}`}
                data-k912-chapter={heading.number}
              className="mb-8 rounded-[24px] border border-[#d9e6f2] bg-white p-8 shadow-sm print:break-before-auto print:rounded-none print:border-0 print:shadow-none"
            >
              <div className="mb-6 h-1 w-20 rounded-full bg-[#7aa7c9]" />
              <h2 className="mb-7 text-2xl font-semibold">
                {heading.title}
              </h2>

              <div className="space-y-4">
                {blocks.map((block, index) => {
                  if (block.kind === "table") {
                    return (
                      <table
                        key={`table-${index}`}
                        className="my-5 w-full border-collapse text-left text-sm print:break-inside-avoid"
                      >
                        <thead>
                          <tr className="bg-[#e8f2fa]">
                            {block.rows[0].map((cell, i) => (
                              <th key={i} className="border border-[#c7ddeb] p-3 text-[#244d70]">
                                {cell}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.slice(1).map((row, rowIndex) => (
                            <tr key={rowIndex}>
                              {row.map((cell, cellIndex) => (
                                <td
                                  key={cellIndex}
                                  className="border border-[#c7ddeb] p-3 align-top leading-6"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    );
                  }

                  const text = block.text;
                  const isSubheading = block.kind === "heading" || (isZh && (
                    /^\d+\.\d+\s*[｜|.]?/.test(text) ||
                    /^(日常体验|可持续的爱好|开放项目与进一步探索|家长观察|活动资源)$/.test(text)));

                  return isSubheading ? (
                    <h3 key={index} className="mt-7 border-l-[3px] border-[#79a9cc] pl-4 text-base font-semibold leading-7 text-[#244d70]">
                      {text}
                    </h3>
                  ) : (
                    <p key={index} className={`text-sm leading-8 text-[#38536c]${isZh ? "" : " whitespace-pre-line break-words"}`}>
                      {block.kind === "item" ? <span aria-hidden="true">• </span> : null}{text}
                    </p>
                  );
                })}
              </div>

              <a href={`#${TABLE_OF_CONTENTS_ID}`} className="mt-6 inline-block text-sm text-[#426c90] print:hidden">{isZh ? "返回目录" : "Back to contents"}</a>

            </section>
          );
        })}
        <div className="print:hidden">
          <ReportNavigation
            primary={{ href: `/kids/result/${report.facts.sessionId}`, label: isZh ? "返回免费结果" : "Back to free results" }}
            secondary={{ href: "/kids", label: isZh ? "儿童测评首页" : "Kids assessment home" }}
          />
        </div>
      </div>
    </main>
  );
}

// K912-LAYOUT-01: use the approved 1025 report renderer.
// Keep the existing public report component API unchanged.
export function K912ProfessionalReportDocument({
  report,
}: {
  readonly report: GeneratedK912ProfessionalReport;
}) {
  return <K9121025ReportDocument report={report} />;
}
