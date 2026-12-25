// 樂團歌單。資料依各影片的 YouTube 說明欄；新歌加在最上面。
export interface Song {
  title: string;
  kind: string; // 原創／台語改編／重新編曲
  credit: string;
  year: string;
  mv: string; // YouTube 影片 ID
  lyricVideo?: string; // 歌詞版 MV 的影片 ID
}

export const songs: Song[] = [
  { title: '耶和華祝福滿滿', kind: '搖滾版', credit: '詞 李信儀・曲 游智婷・編曲 CBK', year: '2026', mv: '6v7WlMStipY' },
  {
    title: 'Last Battle｜無名的傳道者IV',
    kind: '台語版',
    credit: '詞曲 Top Worship・台譯 林碧亮',
    year: '2026',
    mv: '4UGt59OikSo',
    lyricVideo: 'BJX-20wtwVk',
  },
  { title: '祢是我的主', kind: '原創', credit: '詞曲 CBK・台譯 林碧亮', year: '2025', mv: 'WILRJ70xu_A', lyricVideo: 'IJTXxOY7Imw' },
  {
    title: '感謝神 I Thank God',
    kind: '台語版',
    credit: '原曲 Jesse Cline 等・台譯 CBK、林碧亮',
    year: '2025',
    mv: '4GqEZp5kejY',
    lyricVideo: 'GpHpHyt5MM4',
  },
];
