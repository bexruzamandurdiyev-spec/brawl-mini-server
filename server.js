const io = require("socket.io")(process.env.PORT || 3000, {
  cors: { origin: "*" } // Har qanday saytdan ulanishga ruxsat beradi
});

let players = {};

io.on("connection", (socket) => {
  console.log("O'yinchi ulandi:", socket.id);

  // Yangi o'yinchini ro'yxatga olish
  players[socket.id] = { x: 100, y: 100, id: socket.id, hp: 3200 };

  // Hamma o'yinchilarga yangi odam haqida xabar berish
  io.emit("currentPlayers", players);

  // O'yinchi harakatini boshqalarga yuborish
  socket.on("playerMovement", (movementData) => {
    if (players[socket.id]) {
      players[socket.id].x = movementData.x;
      players[socket.id].y = movementData.y;
      socket.broadcast.emit("playerMoved", players[socket.id]);
    }
  });

  // O'yinchi chiqib ketsa
  socket.on("disconnect", () => {
    delete players[socket.id];
    io.emit("playerDisconnected", socket.id);
  });
});