"use client";

import { ReportNavigation, ReportPrintButton } from "@/components/report";
import { RIASEC_DIMENSIONS, type CareerReportSection, type RiasecResultContract } from "@/data/career";
import { getCareerReportDictionary } from "@/data/i18n";
import type { SupportedLocale } from "@/data/shared";
import styles from "./career-report-v2.module.css";

const anchor = (section: CareerReportSection) =>
  `career-report-${String(section.order).padStart(2, "0")}-${section.id}`;
const tableSections = new Set(["work-environment", "career-fields", "role-options", "decision-framework"]);

export function CareerReportV2Document({ result, sections, locale, preview = false }: {
  readonly result: RiasecResultContract;
  readonly sections: readonly CareerReportSection[];
  readonly locale: SupportedLocale;
  readonly preview?: boolean;
}) {
  const dictionary = getCareerReportDictionary(locale);
  const zh = locale === "zh";
  const date = new Date(result.completedAt);
  const completed = Number.isNaN(date.getTime()) ? result.completedAt
    : new Intl.DateTimeFormat(dictionary.dateLocale, { dateStyle: "medium", timeStyle: "short" }).format(date);
  return (
    <main className={styles.document} data-career-report-version="V2" lang={zh ? "zh-CN" : "en"}>
      <div className={styles.screenBar}>
        <span>{dictionary.header.subtitle}{preview ? (zh ? " · 本地模拟数据预览" : " · Local synthetic-data preview") : ""}</span>
        <ReportPrintButton label={dictionary.header.print} />
      </div>
      <header className={styles.cover}>
        <div className={styles.brand}>INNERGEO <span>/ CAREER INSIGHT SERIES</span></div>
        <div className={styles.coverMiddle}>
          <div className={styles.eyebrow}>{dictionary.header.eyebrow}</div>
          <h1>{dictionary.header.subtitle}</h1>
          <p className={styles.coverSubtitle}>{result.code}｜{result.ranking.slice(0, 3).map(d => dictionary.dimensionNames[d]).join(" × ")}</p>
          <div className={styles.heroCode}>{result.code}</div>
          <p className={styles.coverText}>{dictionary.header.description}</p>
        </div>
        <dl className={styles.metadata}>
          <div><dt>{dictionary.header.completed}</dt><dd>{completed}</dd></div>
          <div><dt>{dictionary.header.questionBank}</dt><dd>{result.questionBankVersion}</dd></div>
          <div><dt>{dictionary.header.session}</dt><dd>{result.sessionId.slice(0, 8)}…</dd></div>
        </dl>
        <div className={styles.coverFoot}><span>INNERGEO · CAREER PROFESSIONAL REPORT V2</span><span>{result.code}</span></div>
      </header>
      <div className={styles.content}>
        <nav id="career-report-table-of-contents" className={styles.contents} aria-label={dictionary.contents.ariaLabel}>
          <h2>{dictionary.contents.title}</h2>
          <p>{dictionary.contents.description}</p>
          <div className={styles.tocGrid}>{sections.map(section => (
            <a href={`#${anchor(section)}`} key={section.id}><span>{String(section.order).padStart(2, "0")}</span>{section.title}</a>
          ))}</div>
        </nav>
        {sections.map(section => (
          <section key={section.id} id={anchor(section)} className={styles.section} data-career-section={section.id}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionNumber}>{zh ? "章节" : "SECTION"} {String(section.order).padStart(2, "0")}</span>
              <h2>{section.title}</h2>
              <p className={styles.subtitle}>{section.description}</p>
            </div>
            <div className={styles.sectionBody}>
              {section.id === "result-profile" && <div className={styles.scoreBox}>
                {RIASEC_DIMENSIONS.map(d => (
                  <div className={styles.scoreRow} key={d} data-career-dimension={d}>
                    <div className={styles.scoreName}><strong>{d}</strong> {dictionary.dimensionNames[d]}</div>
                    <div className={styles.track} aria-hidden="true"><div style={{ width: `${result.percentages[d]}%` }} /></div>
                    <span className={styles.scoreValue}>{result.scores[d]}{zh ? "分" : " pts"} · {result.percentages[d]}%</span>
                  </div>
                ))}
              </div>}
              {section.id === "code-overview" && <div className={styles.threeGrid}>
                {result.ranking.slice(0, 3).map(d => (
                  <div key={d} className={styles.dimension} data-career-top-dimension={d}>
                    <div className={styles.dimensionCode}>{d}</div><h3>{dictionary.dimensionNames[d]}</h3>
                    <p>{result.scores[d]}{zh ? "分" : " pts"} · {result.percentages[d]}%</p>
                  </div>
                ))}
              </div>}

              {(section.id === "career-fields" || (!zh && (section.id === "work-environment" || section.id === "decision-framework"))) && (
                <div className={styles.careerFieldsPrint}>
                  {section.blocks.map(block => (
                    <article key={block.id} className={styles.careerFieldsPrintBlock}>
                      <div className={styles.careerFieldsPrintLabel}>
                        <span className={styles.kicker}>
                          {dictionary.blockLabels[block.type]}
                        </span>
                        <h3>{block.title}</h3>
                      </div>
                      <div className={styles.blockText}>{block.content}</div>
                    </article>
                  ))}
                </div>
              )}
              {tableSections.has(section.id) ? (
                <div className={`${styles.tableWrap} ${(section.id === "career-fields" || (!zh && (section.id === "work-environment" || section.id === "decision-framework"))) ? styles.careerFieldsScreenTable : ""}`}><table className={styles.table}>
                  <thead><tr><th scope="col">{zh ? "主题" : "Topic"}</th><th scope="col">{zh ? "专业解读" : "Professional interpretation"}</th></tr></thead>
                  <tbody>{section.blocks.map(block => (
                    <tr key={block.id} data-career-block={block.id}>
                      <th scope="row"><span className={styles.kicker}>{dictionary.blockLabels[block.type]}</span><h3>{block.title}</h3></th>
                      <td className={styles.blockText}>{block.content}</td>
                    </tr>
                  ))}</tbody>
                </table></div>
              ) : section.blocks.map(block => (
                <article key={block.id} data-career-block={block.id} className={block.type === "summary" ? styles.insight : styles.reportBlock}>
                  <span className={styles.kicker}>{dictionary.blockLabels[block.type]}</span>
                  <h3>{block.title}</h3><p className={styles.blockText}>{block.content}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
        <footer className={styles.footer}><span>INNERGEO · CAREER PROFESSIONAL REPORT V2</span><span>{result.code}</span></footer>
        <div className={styles.navigation}><ReportNavigation
          primary={{ href: `/career/result/${result.sessionId}`, label: dictionary.navigation.result }}
          secondary={{ href: "/career", label: dictionary.navigation.overview }}
        /></div>
      </div>
    </main>
  );
}
