import express from "express";


const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Express 서버</h1><div>아니 이건 아니죠</div>");
});

app.listen(3000, () => {
  console.log("서버가 실행되었습니다. http://localhost:3000");
})


