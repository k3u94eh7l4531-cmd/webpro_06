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
  const id = game.length > 0 ? Math.max( ...game.map( g => g.id ) ) + 1 : 1;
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

app.listen(8080, () => console.log("Example app listening on port 8080!"));
