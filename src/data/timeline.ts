// 樂團大事記。日期依樂團 IG 貼文與 YouTube 發布日期；只知道月份的就只寫到月。
// type：show 演出、release 作品、news 其他里程碑
export interface TimelineItem {
  date: string;
  type: 'show' | 'release' | 'news';
  title: string;
  place?: string;
  link?: string;
}

export const timeline: TimelineItem[] = [
  { date: '2026.12.25', type: 'show', title: 'FREESTYLES 聖誕特別活動｜台味抵家', place: '桃園南崁' },
  { date: '2026.12.03', type: 'release', title: '〈耶和華祝福滿滿〉搖滾版 MV' },
  { date: '2026.08', type: 'news', title: '第一批自創周邊開放預購' },
  { date: '2026.06', type: 'show', title: '東石端午節表演', place: '嘉義東石' },
  { date: '2026.05', type: 'show', title: '西海岸禱告週' },
  { date: '2026.02', type: 'show', title: '雲林全福會成立大會', place: '雲林' },
  { date: '2026.01.26', type: 'release', title: '〈Last Battle〉台語版 MV，與 Top Worship 合作' },
  { date: '2025.12.25', type: 'show', title: '麻豆聖誕音樂會', place: '台南麻豆' },
  { date: '2025.12', type: 'news', title: 'IN Love 詩歌創作比賽第二名' },
  { date: '2025.11.22', type: 'show', title: '第六屆西海岸聖誕文化節 感恩音樂祭', place: '嘉義布袋' },
  { date: '2025.11.08', type: 'show', title: '嘉義縣社會局活動演出', place: '嘉義' },
  { date: '2025.10', type: 'news', title: '接受《基督教今日報》專訪', link: 'https://cdn-news.org/news/N2510140001' },
  { date: '2025.09.03', type: 'release', title: '原創台語詩歌〈祢是我的主〉MV' },
  { date: '2025.06.21', type: 'release', title: '〈感謝神 I Thank God〉台語版 MV' },
  { date: '2024.10', type: 'show', title: '第一次登台' },
];
