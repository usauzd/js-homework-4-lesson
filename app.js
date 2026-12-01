// let price = +prompt("g'osh narxini kiriting:"); //200min
// let krit = (price >= 200000 && "Omiman qimmat ekan") || "olaman 1kg bering";
// console.log(krit);
// let son = +prompt("Son kiriting: ");
// if (son == 0) {
//   console.log("son 0 ga teng");
// } else if (son % 15 == 0) {
//   console.log("son 15 ga qoldiqsiz bo'linadi");
// } else if (son % 3 == 0) {
//   console.log("son 3 ga qoldiqsiz bo'linadi");
// } else if (son % 5 == 0) {
//   console.log("son 5 ga qoldiqsiz bo'linadi");
// } else {
//   console.log("son 3,5,15 ga qoldiqsiz bo'linmaydi");
// }

// let son = +prompt("Ball kiriting: ");
// if (son == 0) {
//   console.log("Ball 0 ga teng Oqime qo'yor");
// } else if (son > 0 && son < 60) {
//   console.log("Daminizni oling:");
// } else if (son >= 60 && son < 70) {
//   console.log("Baxoingiz 3 ga teng");
// } else if (son >= 70 && son < 90) {
//   console.log("Baxoingiz 4 ga teng");
// } else if (son >= 90 && son <= 100) {
//   console.log("Baxoingiz 5 ga teng");
// }else {
//   console.log("Baxoni noto'g'ri kiritdingiz");
// }
// let yosh = +prompt("Yoshingizni kiriting: ");
// if (yosh <= 0) {
//   console.log("Yoshingizni noto'g'ri kiritdingiz Hali tug'ilmagansiz");
// } else if (yosh > 0 && yosh < 7) {
//   console.log("Siz hali maktabga bormaysiz");
// } else if (yosh === 7) {
//   console.log("Siz maktabda 1-sinfsiz");
// } else if (yosh === 8) {
//   console.log("Siz maktabda 2-sinfsiz");
// } else if (yosh === 9) {
//   console.log("Siz maktabda 3-sinfsiz");
// } else if (yosh === 10) {
//   console.log("Siz maktabda 4-sinfsiz");
// } else if (yosh === 11) {
//   console.log("Siz maktabda 5-sinfsiz");
// } else if (yosh === 12) {
//   console.log("Siz maktabda 6-sinfsiz");
// } else if (yosh === 13) {
//   console.log("Siz maktabda 7-sinfsiz");
// } else if (yosh === 14) {
//   console.log("Siz maktabda 8-sinfsiz");
// } else if (yosh === 15) {
//   console.log("Siz maktabda 9-sinfsiz");
// } else if (yosh === 16) {
//   console.log("Siz maktabda 10-sinfsiz");
// } else if (yosh === 17) {
//   console.log("Siz maktabda 11-sinfsiz");
// } else {
//   console.log("Siz maktabda o'qimaysiz");
// }

// let son = +prompt("3 xonali son kiriting:");
// if (son === 0) {
//   console.log("son 0 ga teng");
// } else if (son > 99 && son < 1000) {
//   let yuzliklar = (son - (son % 100)) / 100;
// }
// =====================================================================================================

// 1. Yoshni tekshirish
// • Foydalanuvchidan yoshini so‘rang.
// • Agar yoshi 18 yoki undan katta bo‘lsa, “Siz voyaga yetgansiz” chiqaring.
// • Aks holda “Siz hali voyaga yetmagansiz” chiqaring.
//
// let yosh = +prompt("Yosh kiriting:");
// if (yosh === 0) {
//   console.log("Siz hali tugilmagansiz");
// } else if (yosh >= 18) {
//   console.log("Siz voyaga yetgansiz");
// } else {
//   console.log("Siz hali voyaga yetmagansiz");
// }
//
// 2. Juft yoki toq
// • Foydalanuvchidan son oling.
// • Agar son 2 ga qoldiqsiz bo‘linsa, “Juft son” chiqaring.
// • Aks holda “Toq son” chiqaring.
//
// let son = +prompt("Son kiriting:");
// if (son === 0) {
//   console.log("Juft ham, toq ham emas");
// } else if (son % 2 === 0) {
//   console.log("Juft son");
// } else {
//   console.log("Toq son");
// }
//
// 3. Musbat yoki manfiy
// • Foydalanuvchidan son oling.
// • Agar son 0 dan katta bo‘lsa, “Musbat son”.
// • Aks holda “Manfiy yoki nol” chiqaring.
//
// let son = +prompt("Son kiriting:");
// if (son === 0) {
//   console.log("Musbat ham, manfiy ham emas");
// } else if (son > 0) {
//   console.log("Musbat son");
// } else {
//   console.log("Manfiy son");
// }
//
// 4. Parol tekshirish
// • Foydalanuvchidan parol so‘rang.
// • Agar parol “admin123” ga teng bo‘lsa, “Xush kelibsiz!”.
// • Aks holda “Parol noto‘g‘ri” chiqaring.
//
// let parol = prompt("Parolni kiriting:");
// if (parol === "admin123") {
//   console.log("Xush kelibsiz");
// } else {
//   console.log("Parol noto'g'ri kitirding");
// }
//
// 5. Imtihon natijasi
// • O‘quvchidan imtihon balini oling.
// • Agar ball 60 yoki undan yuqori bo‘lsa, “Siz imtihondan o‘tdingiz”.
// • Aks holda “Siz imtihondan o‘ta olmadingiz” chiqaring.
//
// let ball = +prompt("Ballni kiriting:");
// if (ball === 0) {
//   console.log("Siz dam olishingiz kerak");
// } else if (ball >= 60) {
//   console.log("Siz imtihondan o'tdingiz");
// } else {
//   console.log("Siz imtihondan o'ta olmadingiz");
// }
//
// 6. Do‘kon chegirmasi
// • Mahsulot narxini kiriting.
// • Agar narx 500 000 so‘mdan yuqori bo‘lsa, 10% chegirma bering.
// • Aks holda chegirma berilmasin.
// • Yakuniy narxni ekranga chiqaring.
//
// let narx = +prompt("Mahsulot narxini kiriting:");
// if (narx > 500000) {
//   let chegirma = narx * 0.9;
//   console.log("Yakuniy narx:", chegirma);
// } else {
//   console.log("Yakuniy narx:", narx);
// }
// //
// 7. Login va parol
// • Foydalanuvchidan login va parol so‘rang.
// • Login “admin” va parol “12345” bo‘lsa, “Admin panelga xush kelibsiz”.
// • Aks holda “Login yoki parol xato” chiqaring.
//
// let login = prompt("Loginni kiriting:");
// let parol = prompt("Parolni kiriting:");
// if (login === "admin" && parol === "12345") {
//   console.log("Admin panelga xush kelibsiz");
// } else {
//   console.log("Login yoki parol xato");
// }
//
// 8. Bankomat
// • Foydalanuvchida 1 000 000 so‘m pul bor deb hisoblang.
// • Foydalanuvchidan yechib olmoqchi bo‘lgan summani so‘rang.
// • Agar summa mavjud puldan kam yoki teng bo‘lsa, pulni yeching.
// • Aks holda “Hisobingizda mablag‘ yetarli emas” chiqaring.
//
// let user = +prompt("Yechmoqchi bolgan summani kiriting: ");
// if (user === 0) {
//   console.log("Xisobingizda summa mavjud emas!");
// } else if (user < 0) {
//   console.log("Manfiy qiymat mavjud emas!");
// } else if (user <= 1000000) {
//   console.log(user, "so'm summa yechdingiz");
// } else {
//   console.log("Hisobingizda mablag‘ yetarli emas");
// }
//
// 9. Yetkazib berish xizmati
// • Buyurtma summasini kiriting.
// • Agar buyurtma 200 000 so‘m yoki undan yuqori bo‘lsa, yetkazib berish bepul.
// • Aks holda yetkazib berish uchun 20 000 so‘m qo‘shing.
// • Umumiy to‘lovni chiqaring.
//
// let buyutma = +prompt("Buyurtma summmasini kiriting:");
// if (buyutma <= 0) {
//   console.log("Qiymat mavjud emas!");
// } else if (buyutma > 200000) {
//   console.log("Buyurtmani yetkazib berish bepul");
// } else {
//   let byyolkiro = buyutma + 20000;
//   console.log("Yolkirolari bilan:", byyolkiro);
// }
//
// 10. Kino chiptasi
// • Foydalanuvchidan yoshini va chipta narxini so‘rang.
// • Agar yoshi 12 dan kichik bo‘lsa, chipta narxiga 50% chegirma bering.
// • Aks holda to‘liq narxni hisoblang.
// • Yakuniy narxni chiqaring.
//
// let yosh = +prompt("Yoshingizni kiriting:");
// let chipta = +prompt("Chipta narxini so‘rang:");
// if (yosh < 12) {
//   let chegirma = chipta / 2;
//   console.log(chegirma);
// } else {
//   console.log(chipta);
// }
// 
// Ishlash qoidalari
// • Ma’lumotlarni prompt() orqali oling.
// • Son qiymatlarini Number() yordamida songa aylantiring.
// • if / else dan foydalaning.
// • Natijani console.log() orqali chiqaring.
// • Hozircha else if, ternary operator va function ishlatmang.
