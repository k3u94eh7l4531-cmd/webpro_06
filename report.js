"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use("/public", express.static(__dirname + "/public"));

// ============================================================
// 好きなゲーム紹介システム
// ============================================================

let game = [
  { id:1, title:"スプラトゥーン3", hard:"Nintendo Switch", genre:"アクション", release:"2022-09-09", rating:5, point:"友達と協力して遊べる" },
  { id:2, title:"ゼルダの伝説 ティアーズ オブ ザ キングダム", hard:"Nintendo Switch", genre:"アクションアドベンチャー", release:"2023-05-12", rating:5, point:"自由に冒険できる" },
  { id:3, title:"ポケットモンスター スカーレット", hard:"Nintendo Switch", genre:"RPG", release:"2022-11-18", rating:4, point:"オープンワールドで旅ができる" },
];

// 一覧表示
app.get("/game", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('game', {data: game} );
});

// Create（追加画面へ）
// "/game/:number" より前に書くこと（createが:numberとして扱われないようにするため）
app.get("/game/create", (req, res) => {
  res.redirect('/public/game_new.html');
});

// Read（詳細表示）
app.get("/game/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = game[ number ];
  res.render('game_detail', {id: number, data: detail} );
});

// Delete（削除）
app.get("/game/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  game.splice( req.params.number, 1 );
  res.redirect('/game' );
});

// Edit（編集画面）
app.get("/game/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = game[ number ];
  res.render('game_edit', {id: number, data: detail} );
});

// Update（更新）
app.post("/game/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  game[req.params.number].title = req.body.title;
  game[req.params.number].hard = req.body.hard;
  game[req.params.number].genre = req.body.genre;
  game[req.params.number].release = req.body.release;
  game[req.params.number].rating = Number( req.body.rating );
  game[req.params.number].point = req.body.point;
  console.log( game );
  res.redirect('/game' );
});

// Create（登録）
app.post("/game", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // 今ある一番大きいIDの次の番号にする（削除しても重ならないように）
  let id;
  if( game.length > 0 ) {
    id = Math.max( ...game.map( g => g.id ) ) + 1;
  } else {
    id = 1;
  }
  const title = req.body.title;
  const hard = req.body.hard;
  const genre = req.body.genre;
  const release = req.body.release;
  const rating = Number( req.body.rating );
  const point = req.body.point;
  game.push( { id: id, title: title, hard: hard, genre: genre, release: release, rating: rating, point: point } );
  console.log( game );
  res.render('game', {data: game} );
});

// ============================================================
// アニメ視聴記録システム
// ============================================================

let anime = [
  { id:1, title:"葬送のフリーレン", season:"2023年秋", studio:"マッドハウス", episodes:28, watched:28, rating:5 },
  { id:2, title:"SPY×FAMILY", season:"2022年春", studio:"WIT STUDIO×CloverWorks", episodes:25, watched:25, rating:4 },
  { id:3, title:"薬屋のひとりごと", season:"2023年秋", studio:"TOHO animation STUDIO×OLM", episodes:24, watched:12, rating:4 },
];

// 一覧表示
app.get("/anime", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('anime', {data: anime} );
});

// Create（追加画面へ）
// "/anime/:number" より前に書くこと（createが:numberとして扱われないようにするため）
app.get("/anime/create", (req, res) => {
  res.redirect('/public/anime_new.html');
});

// Read（詳細表示）
app.get("/anime/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = anime[ number ];
  res.render('anime_detail', {id: number, data: detail} );
});

// Delete（削除）
app.get("/anime/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  anime.splice( req.params.number, 1 );
  res.redirect('/anime' );
});

// Edit（編集画面）
app.get("/anime/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = anime[ number ];
  res.render('anime_edit', {id: number, data: detail} );
});

// Update（更新）
app.post("/anime/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  anime[req.params.number].title = req.body.title;
  anime[req.params.number].season = req.body.season;
  anime[req.params.number].studio = req.body.studio;
  anime[req.params.number].episodes = Number( req.body.episodes );
  anime[req.params.number].watched = Number( req.body.watched );
  anime[req.params.number].rating = Number( req.body.rating );
  console.log( anime );
  res.redirect('/anime' );
});

// Create（登録）
app.post("/anime", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // 今ある一番大きいIDの次の番号にする（削除しても重ならないように）
  let id;
  if( anime.length > 0 ) {
    id = Math.max( ...anime.map( x => x.id ) ) + 1;
  } else {
    id = 1;
  }
  const title = req.body.title;
  const season = req.body.season;
  const studio = req.body.studio;
  const episodes = Number( req.body.episodes );
  const watched = Number( req.body.watched );
  const rating = Number( req.body.rating );
  anime.push( { id: id, title: title, season: season, studio: studio, episodes: episodes, watched: watched, rating: rating } );
  console.log( anime );
  res.render('anime', {data: anime} );
});

// ============================================================
// キャラクター図鑑システム
// ============================================================

let chara = [
  { id:1, name:"フリーレン", work:"葬送のフリーレン", voice:"種﨑敦美", birthday:"不明", point:"魔法への探究心" },
  { id:2, name:"アーニャ・フォージャー", work:"SPY×FAMILY", voice:"種﨑敦美", birthday:"不明", point:"表情がころころ変わる" },
  { id:3, name:"猫猫", work:"薬屋のひとりごと", voice:"悠木碧", birthday:"不明", point:"毒と薬への好奇心" },
];

// 一覧表示
app.get("/chara", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('chara', {data: chara} );
});

// Create（追加画面へ）
// "/chara/:number" より前に書くこと（createが:numberとして扱われないようにするため）
app.get("/chara/create", (req, res) => {
  res.redirect('/public/chara_new.html');
});

// Read（詳細表示）
app.get("/chara/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = chara[ number ];
  res.render('chara_detail', {id: number, data: detail} );
});

// Delete（削除）
app.get("/chara/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  chara.splice( req.params.number, 1 );
  res.redirect('/chara' );
});

// Edit（編集画面）
app.get("/chara/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = chara[ number ];
  res.render('chara_edit', {id: number, data: detail} );
});

// Update（更新）
app.post("/chara/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  chara[req.params.number].name = req.body.name;
  chara[req.params.number].work = req.body.work;
  chara[req.params.number].voice = req.body.voice;
  chara[req.params.number].birthday = req.body.birthday;
  chara[req.params.number].point = req.body.point;
  console.log( chara );
  res.redirect('/chara' );
});

// Create（登録）
app.post("/chara", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // 今ある一番大きいIDの次の番号にする（削除しても重ならないように）
  let id;
  if( chara.length > 0 ) {
    id = Math.max( ...chara.map( x => x.id ) ) + 1;
  } else {
    id = 1;
  }
  const name = req.body.name;
  const work = req.body.work;
  const voice = req.body.voice;
  const birthday = req.body.birthday;
  const point = req.body.point;
  chara.push( { id: id, name: name, work: work, voice: voice, birthday: birthday, point: point } );
  console.log( chara );
  res.render('chara', {data: chara} );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
