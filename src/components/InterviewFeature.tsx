import { useTranslation } from '../i18n/Locale';
import interview from '../content/artist-closeup.json';
import Icon from './Icon';
import '../styles/interview-feature.css';

export default function InterviewFeature() {
 const { t } = useTranslation();
 return <section className="interview-feature" id="interview" aria-labelledby="interview-title">
  <header className="studio-heading"><div><span className="small-label">{t("The artist, in his own words")}</span><h2 id="interview-title">{t("In conversation.")}</h2></div><p>{t("One painting.")}<br />{t("Fifty years of looking.")}</p></header>
  <div className="studio-feature-masthead"><span>{t(interview.publication)}</span><span>{t("Interview with Yi Kai / ")}{t(interview.date)}</span></div>
  <div className="interview-opening">
   <blockquote>{t(interview.pullQuote)}<cite>{t("Yi Kai, in Artist Closeup")}</cite></blockquote>
   <div className="interview-intro">
    <p>{t("Artist Closeup asked Yi Kai about the road from the Railway Corps to the studio, the cultures his paintings hold in conversation, and why he leaves part of every canvas unfinished.")}</p>
    <p className="studio-feature-credit">{t("Written by ")}{t(interview.author)}</p>
    <a className="text-link" href={interview.url} target="_blank" rel="noreferrer">{t("Read the full interview ")}<Icon name="diagonal" /></a>
   </div>
  </div>
  <figure className="interview-artwork">
   <img src={`${import.meta.env.BASE_URL}studio/artist-closeup/portraits-of-a-monster-grow-up.webp`} width={1854} height={723} alt={t("Portraits of a Monster Grow Up, an oil painting by Yi Kai: five faces side by side, built from fractured planes of colour.")} loading="lazy" decoding="async" />
   <figcaption><em>Portraits of a Monster Grow Up</em><span>{t("Oil on canvas")}{t(" · ")}14 × 35 in.</span></figcaption>
  </figure>
 </section>;
}
