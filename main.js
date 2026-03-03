// if1. Butun son berilgan. Agar berilgan son musbat bo`lsa, 1 ga oshiring, aks holda
// 2 ga kamaytiring. Hosil bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.
// let son = parseInt(prompt("Butun son kiriting: "));
// if (son > 0) {
//     son += 1;
// } else {
//     son -= 2;
// }
// alert(son);
// if2. Uchta butun son berilgan. Shu sonlar orasidan nechta musbat va manfiy son
// borligini aniqlovchi programma tuzilsin.
// let son1 = parseInt(prompt("Birinchi butun sonni kiriting: "));
// let son2 = parseInt(prompt("Ikkinchi butun sonni kiriting: "));
// let son3 = parseInt(prompt("Uchinchi butun sonni kiriting: "));
// let musbatSoni = 0;
// let manfiySoni = 0;
// if (son1 > 0) {
//     musbatSoni += 1;
// } else if (son1 < 0) {
//     manfiySoni += 1;
// }
// if (son2 > 0) {
//     musbatSoni += 1;
// } else if (son2 < 0) {
//     manfiySoni += 1;
// }
// if (son3 > 0) {
//     musbatSoni += 1;
// } else if (son3 < 0) {
//     manfiySoni += 1;
// }
// alert("Musbat sonlar: " + musbatSoni + ", Manfiy sonlar: " + manfiySoni);
// if3. Uchta son berilgan. Shu sonlarni avval kichigini keyin kattasini ekranga
// chiqaruvchi programma tuzilsin.
// let son1 = parseFloat(prompt("Birinchi sonni kiriting: "));
// let son2 = parseFloat(prompt("Ikkinchi sonni kiriting: "));
// let son3 = parseFloat(prompt("Uchinchi sonni kiriting: "));
// let kichikSon = Math.min(son1, son2, son3);
// let kattaSon = Math.max(son1, son2, son3);
// alert("Kichik son: " + kichikSon + ", Katta son: " + kattaSon);
// if4. Uchta butun son berilgan. Shu sonlarni ikkitasi o`zaro teng, qolgan bittasini
// tartib raqami aniqlansin.
// let son1 = parseInt(prompt("Birinchi butun sonni kiriting: "));
// let son2 = parseInt(prompt("Ikkinchi butun sonni kiriting: "));
// let son3 = parseInt(prompt("Uchinchi butun sonni kiriting: "));
// let tengSon = null;
// let tartibRaqami = null;
// if (son1 === son2 && son1 !== son3) {
//     tengSon = son1;
//     tartibRaqami = 3;
// } else if (son1 === son3 && son1 !== son2) {
//     tengSon = son1;
//     tartibRaqami = 2;
// } else if (son2 === son3 && son2 !== son1) {
//     tengSon = son2;
//     tartibRaqami = 1;
// }// if (tengSon !== null) {
//     alert("Teng son: " + tengSon + ", Tartib raqami: " + tartibRaqami);
// } else {
//     alert("Hech ikkita son teng emas.");
// }
// if5. x haqiqiy soni berilgan. Quyidagi funksiya hisoblansin.
// agar x < -2 yoki x > 2 bo’lsa 2 * x
// aks holda -3 * x;
// let x = parseFloat(prompt("Haqiqiy son kiriting: "));
// let natija;
// if (x < -2 || x > 2) {
//     natija = 2 * x;
// } else {
//     natija = -3 * x;
// }
// alert("Natija: " + natija);
// if6. Butun son berilgan. Berilgan sonni "musbat toq", "musbat juft", "nol", “manfiy
// juft”, “manfiy toq” ekranga yozadigan programma tuzilsin.
// let son = parseInt(prompt("Butun son kiriting: "));
// let natija;
// if (son > 0 && son % 2 === 0) {
//     natija = "musbat juft";
// } else if (son > 0 && son % 2 !== 0) {
//     natija = "musbat toq";
// } else if (son === 0) {
//     natija = "nol";
// } else if (son < 0 && son % 2 === 0) {
//     natija = "manfiy juft";
// } else if (son < 0 && son % 2 !== 0) {
//     natija = "manfiy toq";
// }
// alert("Natija: " + natija);
// Case1. 1-7 gacha bo'lgan butun sonlar berilgan. Kiritilgan songa mos ravishda
// hafta kunlarini so'zda ifodalovchi programma tuzilsin. (1-Dushanba,
// 2-Seshanba,...h.k)
// let kun = parseInt(prompt("1-7 gacha bo'lgan butun son kiriting: "));
// let haftaKuni;
// switch (kun) {
//     case 1:
//         haftaKuni = "Dushanba";
//         break;
//     case 2:
//         haftaKuni = "Seshanba";
//     case 3:
//         haftaKuni = "Chorshanba";
//         break;
//     case 4:
//         haftaKuni = "Payshanba";
//         break;
//     case 5:
//         haftaKuni = "Juma";
//         break;
//     case 6:
//         haftaKuni = "Shanba";
//         break;
//     case 7:
//         haftaKuni = "Yakshanba";
//         break;
//     default:
//         haftaKuni = "Xato: 1-7 gacha bo'lgan son kiriting.";
// }
// alert(haftaKuni);
// Case2. A, B haqiqiy va amal butun soni berilgan. A va B sonlari ustida arifmetik
// amallar bajaruvchi programma tuzilsin. Amal quyidagi qiymatlarni qabul qiladi:
// 1-qo`shish, 2-ayirish, 3-bo`lish, 4- ko`paytirish.
// let A = parseFloat(prompt("A haqiqiy sonini kiriting: "));
// let B = parseFloat(prompt("B haqiqiy sonini kiriting: "));
// let amal = parseInt(prompt("Amalni kiriting (1-qo`shish, 2-ayirish, 3-bo`lish, 4- ko`paytirish): "));
// let natija;
// switch (amal) {
//     case 1:
//         natija = A + B;
//         break;
//     case 2:
//         natija = A - B;
//         break;
//     case 3:
//         if (B !== 0) {
//             natija = A / B;
//         } else {
//             natija = "Xato: Nolga bo'lish mumkin emas";
//         }
//         break;
//     case 4:
//         natija = A * B;
//         break;
//     default:
//         natija = "Xato: Amal noto'g'ri kiritildi";
// }
// alert("Natija: " + natija);
// Case3. Yoshni yillarda aniqlovchi 20-69 gacha butun son berilgan. Kiritilgan sonni
// so`zlarda ifodalovchi programma tuzilsin. ("yigirma yosh", "qirq uch yosh❞ va
// h.k.)
// let yosh = parseInt(prompt("Yoshingizni yillarda kiriting (20-69): "));
// let yoshSozda;
// switch (Math.floor(yosh / 10)) {
//     case 2:
//         yoshSozda = "yigirma";
//         break;
//     case 3:
//         yoshSozda = "o'ttiz";
//         break;
//     case 4:
//         yoshSozda = "qirq";
//         break;
//     case 5:
//         yoshSozda = "ellik";
//         break;
//     case 6:
//         yoshSozda = "oltmish";
//         break;
//     default:
//         yoshSozda = "Xato: 20-69 gacha bo'lgan son kiriting.";
// }
// Abdulaziz Programmer
// UYGA VAZIFA
// if1. Butun son berilgan. Agar, berilgan son musbat bo`lsa, 1 ga oshirilsin, aks holda
// o`zgartirilmasin. Hosil bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.
// let son = parseInt(prompt("Butun son kiriting: "));
// if (son > 0) {
//     son += 1;
// }
// alert("Hosil bo'lgan son: " + son);
// if2. Butun son berilgan. Agar, berilgan son musbat bo`lsa, 1 ga oshiring, agar
// manfiy bo`lsa 2 ga kamaytiring. Agar 0 ga teng bo`lsa, 10 ni o`zlashtirsin. Hosil
// bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.
// let son = parseInt(prompt("Butun son kiriting: "));
// if (son > 0) {
//     son += 1;
// } else if (son < 0) {
//     son -= 2;
// } else {
//     son = 10;
// }
// alert("Hosil bo'lgan son: " + son);
// if3. Uchta butun son berilgan. Shu sonlar orasidan nechta musbat son borligini
// aniqlovchi programma tuzilsin.
// let son1 = parseInt(prompt("Birinchi butun sonni kiriting: "));
// let son2 = parseInt(prompt("Ikkinchi butun sonni kiriting: "));
// let son3 = parseInt(prompt("Uchinchi butun sonni kiriting: "));
// let musbatSoni = 0;
// if (son1 > 0) {
//     musbatSoni += 1;
// }
// if (son2 > 0) {
//     musbatSoni += 1;
// }
// if (son3 > 0) {
//     musbatSoni += 1;
// }
// alert("Musbat sonlar soni: " + musbatSoni);
// if4. Ikkita butun son berilgan. Shu sonlarning kattasini aniqlovchi programma
// tuzilsin.
// let son1 = parseInt(prompt("Birinchi butun sonni kiriting: "));
// let son2 = parseInt(prompt("Ikkinchi butun sonni kiriting: "));
// let kattaSon;
// if (son1 > son2) {
//     kattaSon = son1;
// } else if (son2 > son1) {
//     kattaSon = son2;
// } else {
//     kattaSon = "Ikkala son teng.";
// }
// alert("Katta son: " + kattaSon);
// if5. Ikkita butun son berilgan. Shu sonlarning kichigini tartib raqamini aniqlovchi
// programma tuzilsin.
// let son1 = parseInt(prompt("Birinchi butun sonni kiriting: "));
// let son2 = parseInt(prompt("Ikkinchi butun sonni kiriting: "));
// let kichikSonTartibi;
// if (son1 < son2) {
//     kichikSonTartibi = 1;
// } else if (son2 < son1) {
//     kichikSonTartibi = 2;
// } else {
//     kichikSonTartibi = "Ikkala son teng.";
// }
// alert("Kichik son tartibi: " + kichikSonTartibi);
// if6. Ikkita butun son berilgan. Shu sonlarning avval kattasini keyin kichigini
// ekranga chiqaruvchi programma tuzilsin.
// let son1 = parseInt(prompt("Birinchi butun sonni kiriting: "));
// let son2 = parseInt(prompt("Ikkinci butun sonni kiriting: "));
// let kattaSon;
// let kichikSon;
// if (son1 > son2) {
//     kattaSon = son1;
//     kichikSon = son2;
// } else {
//     kattaSon = son2;
//     kichikSon = son1;
// }
// alert("Katta son: " + kattaSon);
// alert("Kichik son: " + kichikSon);
// if7. A va B haqiqiy sonlari beringan. Shu sonlarni shunday o'zgartirish kerakki, A
// son kichik B son katta bo`lsin. A va B ning qiymati ekranga chiqarilsin.
// let A = parseFloat(prompt("A haqiqiy sonini kiriting: "));
// let B = parseFloat(prompt("B haqiqiy sonini kiriting: "));
// if (A > B) {
//     let temp = A;
//     A = B;
//     B = temp;
// }
// alert("A: " + A + ", B: " + B);
// if8. A va B butun sonlari berilgan. Agar o`zgaruvchilar o`zaro teng bo`lmasa, A va
// B o`zgaruvchilari ularning yig'indisini o`zlashtirsin. Agar teng bo`lsa, 0 ni
// o`zlashtirsin. A va B ning qiymati ekranga chiqarilsin.
// let A = parseInt(prompt("A butun sonini kiriting: "));
// let B = parseInt(prompt("B butun sonini kiriting: "));
// if (A !== B) {
//     let yigindi = A + B;
//     A = yigindi;
//     B = yigindi;
// }
// alert("A: " + A + ", B: " + B);
// if9. A va B butun sonlari berilgan. Agar o`zgaruvchilar o`zaro teng bo`lmasa, A va
// B bu sonlarning kattasini o`zlashtirsin. Agar teng bo`lsa, 0 ni o`zlashtirsin. A va B
// ning qiymati ekranga chiqarilsin.
// let A = parseInt(prompt("A butun sonini kiriting: "));
// let B = parseInt(prompt("B butun sonini kiriting: "));
// if (A !== B) {
//     let kattaSon = Math.max(A, B);
//     A = kattaSon;
//     B = kattaSon;
// } else {
//     A = 0;
//     B = 0;
// }
// alert("A: " + A + ", B: " + B);
// if10. Uchta son berilgan. Shu sonlarni kichigini aniqlovchi programma tuzilsin.
// Abdulaziz Programmer
// let son1 = parseFloat(prompt("Birinchi sonni kiriting: "));
// let son2 = parseFloat(prompt("Ikkinchi sonni kiriting: "));
// let son3 = parseFloat(prompt("Uchinchi sonni kiriting: "));
// let min = Math.min(son1, son2, son3);
// alert("Kichik son: " + min);
// if11. Uchta son berilgan. Shu sonlarni o`ratachasi (ya'ni katta va kichik sonlar
// orasidagi son) ni aniqlovchi programma tuzilsin.
// let son1 = parseFloat(prompt("Birinchi sonni kiriting: "));
// let son2 = parseFloat(prompt("Ikkinchi sonni kiriting: "));
// let son3 = parseFloat(prompt("Uchinchi sonni kiriting: "));
// let ortaSona;
// if ((son1 >= son2 && son1 <= son3) || (son1 <= son2 && son1 >= son3)) {
//     ortaSona = son1;
// } else if ((son2 >= son1 && son2 <= son3) || (son2 <= son1 && son2 >= son3)) {
//     ortaSona = son2;
// } else {
//     ortaSona = son3;
// }
// alert("O`rta son: " + ortaSona);
// if12. Uchta son berilgan. Shu sonlarning yig'indisi eng katta bo'ladigan ikkitasini
// ekranga chiqaruvchi programma tuzilsin.
// let son1 = parseFloat(prompt("Birinchi sonni kiriting: "));
// let son2 = parseFloat(prompt("Ikkinchi sonni kiriting: "));
// let son3 = parseFloat(prompt("Uchinchi sonni kiriting: "));
// let maxYigindi = -Infinity;
// let sonlar = [son1, son2, son3];
// let maxCift = [];
// for (let i = 0; i < sonlar.length; i++) {
//     for (let j = i + 1; j < sonlar.length; j++) {
//         let yigindi = sonlar[i] + sonlar[j];
//         if (yigindi > maxYigindi) {
//             maxYigindi = yigindi;
//             maxCift = [sonlar[i], sonlar[j]];
//         }
//     }
// }
// alert("Yig'indisi eng katta bo'lgan sonlar: " + maxCift[0] + " va " + maxCift[1]);
// if13. A, B, C haqiqiy sonlari berilgan. Agar berilgan sonlar o`sish tartibida berilgan
// bo`lsa, sonlarni ikkilantiring, aks holda sonlarni ishorasi o'zgartirilsin. A, B, C ning
// qiymatlari ekranga chiqarilsin.
// let A = parseFloat(prompt("A haqiqiy sonini kiriting: "));
// let B = parseFloat(prompt("B haqiqiy sonini kiriting: "));
// let C = parseFloat(prompt("C haqiqiy sonini kiriting: "));
// if (A < B && B < C) {
//     A *= 2;
//     B *= 2;
//     C *= 2;
// } else {
//     A = -A;
//     B = -B;
//     C = -C;
// }
// alert("A: " + A + ", B: " + B + ", C: " + C);
// if14. A, B, C haqiqiy sonlari berilgan. Agar berilgan sonlar o'sish yoki kamayish
// tartibida berilgan bo`lsa, sonlarni ikkilantiring, aks holda sonlarni ishorasi
// o'zgartirilsin. A, B, C ning qiymatlari ekranga chiqarilsin.
// let A = parseFloat(prompt("A haqiqiy sonini kiriting: "));
// let B = parseFloat(prompt("B haqiqiy sonini kiriting: "));
// let C = parseFloat(prompt("C haqiqiy sonini kiriting: "));
// if ((A < B && B < C) || (A > B && B > C)) {
//     A *= 2;
//     B *= 2;
//     C *= 2;
// } else {
//     A = -A;
//     B = -B;
//     C = -C;
// }
// alert("A: " + A + ", B: " + B + ", C: " + C);
// if15. To`rtta butun son berilgan. Shu sonlarni uchtasi o`zaro teng, qolgan bittasini
// tartib raqami aniqlansin.
// let son1 = parseInt(prompt("Birinchi butun sonni kiriting: "));
// let son2 = parseInt(prompt("Ikkinchi butun sonni kiriting: "));
// let son3 = parseInt(prompt("Uchinchi butun sonni kiriting: "));
// let son4 = parseInt(prompt("To'rtinchi butun sonni kiriting: "));
// let tengSon = null;
// let tartibRaqami = null;
// if (son1 === son2 && son1 === son3 && son1 !== son4) {
//     tengSon = son1;
//     tartibRaqami = 4;
// } else if (son1 === son2 && son1 === son4 && son1 !== son3) {
//     tengSon = son1;
//     tartibRaqami = 3;
// } else if (son1 === son3 && son1 === son4 && son1 !== son2) {
//     tengSon = son1;
//     tartibRaqami = 2;
// } else if (son2 === son3 && son2 === son4 && son2 !== son1) {
//     tengSon = son2;
//     tartibRaqami = 1;
// }
// if (tengSon !== null) {
//     alert("Teng son: " + tengSon + ", Tartib raqami: " + tartibRaqami);
// } else {
//     alert("Hech uchta son teng emas.");
// }
// if16. x haqiqiy soni berilgan. Quyidagi funksiya hisoblansin.
// agar x≤ 0 bo’lsa -x;
// agar 0<x<2; x^2
// agar x≥2 bo’lsa 4
// let x = parseFloat(prompt("Haqiqiy son kiriting: "));
// let natija;
// if (x <= 0) {
//     natija = -x;
// } else if (x > 0 && x < 2) {
//     natija = x * x;
// } else {
//     natija = 4;
// }
// alert("Natija: " + natija);
// if17. Yil berilgan (musbat butun son). Berilgan yilda nechta kun borligini
// aniqlovchi programma tuzilsin. Kabisa yilida 366 kun bor, kabisa bo'lmagan yilda
// 365 kun bor. Kabisa yil deb 4 ga karrali yillarga aytiladi. Lekin 100 ga karrali yillar
// ichida faqat 400 ga karrali bo'lganlari kabisa yil hisoblanadi. Masalan 300, 1300 va
// 1900 kabisa yili emas. 1200 va 2000 kabisa yili.
// let yil = parseInt(prompt("Yilni kiriting (musbat butun son): "));
// let kunlarSoni;
// if ((yil % 4 === 0 && yil % 100 !== 0) || (yil % 400 === 0)) {
//     kunlarSoni = 366;
// } else {
//     kunlarSoni = 365;
// }
// alert("Yilda kunlar soni: " + kunlarSoni);
// if18. 1-999 oraliqdagi sonlar berilgan. Berilgan sonni "ikki xonali juft son", "uch
// xonali toq son" va x.k. ekranga yozadigan programma tuzilsin.
// Abdulaziz Programmer
// let son = parseInt(prompt("1-999 oraliğında bir sayı girin: "));
// let natija;
// if (son >= 1 && son <= 999) {
//     if (son < 10) {
//         natija = "bir xonali " + (son % 2 === 0 ? "çift" : "tek") + " sayı";
//     } else if (son < 100) {
//         natija = "iki xonali " + (son % 2 === 0 ? "çift" : "tek") + " sayı";
//     } else {
//         natija = "üç xonali " + (son % 2 === 0 ? "çift" : "tek") + " sayı";
//     }
// } else {
//     natija = "Hata: 1-999 arasında bir sayı girin.";
// }
// alert(natija);
// Case1. K butun soni berilgan. Baho natijalarini chiqaruvchi programma
// tuzing.(1-yomon, 2-qoniqarsiz, 3-qoniqarli, 4-yahshi, 5-a'lo). Agar k soni 1-5
// gacha oraliqqa tegishli bo`lmasa "xato" deb chiqarilsin.
// let k = parseInt(prompt("Baho natijasini kiriting (1-5): "));
// let baho;
// switch (k) {
//     case 1:
//         baho = "yomon";
//         break;
//     case 2:
//         baho = "qoniqarsiz";
//         break;
//     case 3:
//         baho = "qoniqarli";
//         break;
//     case 4:
//         baho = "yahshi";
//         break;
//     case 5:
//         baho = "a'lo";
//         break;
//     default:
//         baho = "xato";
// }
// alert("Baho: " + baho);
// Case2. Oy raqamini berilgan. Kiritilgan oy qaysi faslga tegishli ekanligini
// chiqaruvchi programma tuzilsin. (Masalan: 2 chi oy, "qish")
// let oy = parseInt(prompt("Oy raqamini kiriting (1-12): "));
// let fasl;
// if (oy >= 1 && oy <= 12) {
//     if (oy === 12 || oy === 1 || oy === 2) {
//         fasl = "qish";
//     } else if (oy >= 3 && oy <= 5) {
//         fasl = "bahor";
//     } else if (oy >= 6 && oy <= 8) {
//         fasl = "yoz";
//     } else {
//         fasl = "kuz";
//     }
// } else {
//     fasl = "xato: oy raqami 1-12 oraliqda bo'lishi kerak";
// }
// alert("Fasl: " + fasl);
// Case3. Oy raqami berilgan. Shu oyda nechta kun borligini aniqlovchi programma
// tuzilsin.
// let oy = parseInt(prompt("Oy raqamini kiriting (1-12): "));
// let kunlarSoni;
// if (oy === 1 || oy === 3 || oy === 5 || oy === 7 || oy === 8 || oy === 10 || oy === 12) {
//     kunlarSoni = 31;
// } else if (oy === 4 || oy === 6 || oy === 9 || oy === 11) {
//     kunlarSoni = 30;
// } else if (oy === 2) {
//     kunlarSoni = 28; // Kabisa yilini hisobga olish kerak bo'lmaganligi uchun
// }
// alert("Oyda " + kunlarSoni + " kun bor.");
// Case4. Uzinlik birliklari quyidagi tartibda berilgan. 1-desimetr, 2-kilometr, 3-metr,
// 4-millimeter, 5- santimetr. Uzunlik birligini bildiruvchi son berilgan (1 - 5
// oraliqda) va shu birlikdagi kesma uzunligi berilgan (haqiqiy son). Kesmaning
// uzunligini metrlarda ifodalofchi programma tuzilsin.
// let birlik = parseInt(prompt("Uzunlik birligini kiriting (1-desimetr, 2-kilometr, 3-metr, 4-millimeter, 5- santimetr): "));
// let uzunlik = parseFloat(prompt("Kesma uzunluğunu girin: "));
// let uzunlikMetrlarda;
// switch (birlik) {
//     case 1:
//         uzunlikMetrlarda = uzunlik * 0.1; // Desimetrni metrga o'tkazish
//         break;
//     case 2:
//         uzunlikMetrlarda = uzunlik * 1000; // Kilometrni metrga o'tkazish\
//         break;
//     case 3:
//         uzunlikMetrlarda = uzunlik; // Metr o'zgarishsiz
//         break;
//     case 4:
//         uzunlikMetrlarda = uzunlik * 0.001; // Millimetrni metrga o'tkazish
//         break;
//     case 5:
//         uzunlikMetrlarda = uzunlik * 0.01; // Santimetrni metrga o'tkazish
//         break;
//     default:
//         uzunlikMetrlarda = "Xato: Uzunlik birligi 1-5 arasında olmalıdır.";
// }
// alert("Kesma uzunluğu metrlarda: " + uzunlikMetrlarda);
// Case5. Og'irlik birliklari quyidagi tartibda berilgan. 1-kilogramm, 2-milligramm,
// 3-gramm, 4-tonna, 5- sentner. Og'irlik birligini bildiruvchi soni berilgan va shu
// birlikdagi og`irlik qiymati berilgan. Og`irlikni kilogramda ifodalofchi programma
// tuzilsin.
// let birlik = parseInt(prompt("Og'irlik birligini kiriting (1-kilogramm, 2-milligramm, 3-gramm, 4-tonna, 5- sentner): "));
// let ogirlik = parseFloat(prompt("Og'irlik değerini girin: "));
// let ogirlikKilogramda;
// switch (birlik) {
//     case 1:
//         ogirlikKilogramda = ogirlik; // Kilogramm o'zgarishsiz
//         break;
//     case 2:
//         ogirlikKilogramda = ogirlik * 0.000001; // Milligrammni kilogrammga o'tkazish
//         break;
//     case 3:
//         ogirlikKilogramda = ogirlik * 0.001; // Grammni kilogrammga o'tkazish
//         break;
//     case 4:
//         ogirlikKilogramda = ogirlik * 1000; // Tonnani kilogrammga o'tkazish
//         break;
//     case 5:
//         ogirlikKilogramda = ogirlik * 100; // Sentner ni kilogrammga o'tkazish
//         break;
//     default:
//         ogirlikKilogramda = "Xato: Og'irlik birligi 1-5 arasında olmalıdır.";
// }
// alert("Og'irlik kilogrammda: " + ogirlikKilogramda);
// Case6. Sanani bildiruvchi ikkita butun son berilgan D (kun) va M (oy). (Kabisa
// bo`lmagan yil sanasi kiritiladi). Berilgan sanani ifodalovchi programma tuzilsin.
// Kabisa yilida 366 kun, kabisa bo'lmagan yilda 365 kun bor bo'ladi.
// let D = parseInt(prompt("Kun (1-31) kiriting: "));
// let M = parseInt(prompt("Oy (1-12) kiriting: "));
// let sanalar = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// if (M >= 1 && M <= 12) {
//     if (D >= 1 && D <= sanalar[M - 1]) {
//         alert("Sanalar: " + D + " " + M);
//     } else {
//         alert("Xato: Oyga mos kun aralığında bir sayı girin.");
//     }
// } else {
//     alert("Xato: Oy raqami 1-12 arasında olmalıdır.");
// }
// Case7. Ikkita butun son berilgan D (kun) va M (oy). (Kabisa bo`lmagan yil sanasi
// kiritiladi). Berilgan sanadan keyingi sanani ifodalovchi programma tuzilsin.
// let D = parseInt(prompt("Kun (1-31) kiriting: "));
// let M = parseInt(prompt("Oy (1-12) kiriting: "));
// let sanalar = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// if (M >= 1 && M <= 12) {
//     if (D >= 1 && D <= sanalar[M - 1]) {
//         D += 1;
//         if (D > sanalar[M - 1]) {
//             D = 1;
//             M += 1;
//             if (M > 12) {
//                 M = 1;
//             }
//         }
//         alert("Sonraki tarih: " + D + " " + M);
//     } else {
//         alert("Xato: Oyga mos kun oraligida bir sonni kiriting.");
// Case8. Robot faqat to`rtta tomonga ko`cha oladi ("s"-shimol, "j"-janub, "q"-sharq,
// "g"-g'arb) va uchta raqamli kamanda: 0-harakni davom ettir, 1-chapga buril,
// 2-o`ngga buril. Y - robot yo`nalishi va K - kamanda berilgan. Berilgan kamanda
// bajarilgandan keying robot holatini aniqlovchi programma tuzilsin.
// let Y = prompt("Robot yo'nalishini kiriting (s-shimol, j-janub, q-sharq, g-g'arb): ");
// let K = prompt("Kamanda kiriting (0-harakni davom ettir, 1-chapga buril, 2-o'ngga buril): ");
// let yangiYonalish;
// if (K === "0") {
//     yangiYonalish = Y; // Harakni davom ettir, yo'nalish o'zgarmaydi
// } else if (K === "1") {
//     switch (Y) {
//         case "s":
//             yeniYonalish = "g"; // Shimoldan g'arbga buril
//             break;
//         case "j":
//             yeniYonalish = "q"; // Janubdan sharqqa buril
//             break;
//         case "q":
//             yeniYonalish = "s"; // Sharqdan shimolga buril
//             break;
//         case "g":
//             yeniYonalish = "j"; // G'arbdan janubga buril
//             break;
//     }
// } else if (K === "2") {
//     switch (Y) {
//         case "s":
//             yangiYonalish = "q"; // Shimoldan sharqqa buril
//             break;
//         case "j":
//             yangiYonalish = "g"; // Janubdan g'arbga buril
//             break;
//         case "q":
//             yangiYonalish = "j"; // Sharqdan janubga buril
//             break;
//         case "g":
//             yeniYonalish = "s"; // G'arbdan shimolga buril
//             break;
//     }
// } else {
//     alert("Xato: Kamanda 0, 1 yoki 2 bo'lishi kerak.");
// }
// alert("Yangi yo'nalish: " + yangiYonalish);
// Case9. O'yin kartasi turlari berilgan 1-g`isht, 2-olma, 3-chillak, 4-qarg`a. 10 lik
// kartadan katta kartalar quyidagi qiymatlarni o`zlashtirgan: 11-valet, 12-dama,
// 13-qirol, 14-tuz. Ikkita butun son berilgan N-karta qiymati (6≤ N ≤14), M-karta
// turi(1≤M ≤4) kiritilganda karta nomlarini (masalan: "olti qarg`a”) chiqarib
// beruvchi programma tuzilsin.
// let N = 6;  // karta qiymati (6 ≤ N ≤ 14)
// let M = 4;  // karta turi (1 ≤ M ≤ 4)

// // Qiymat nomlari
// let qiymatlar = {
//     6: "olti",
//     7: "yetti",
//     8: "sakkiz",
//     9: "to‘qqiz",
//     10: "o‘n",
//     11: "valet",
//     12: "dama",
//     13: "qirol",
//     14: "tuz"
// };

// // Karta turlari
// let turlar = {
//     1: "g‘isht",
//     2: "olma",
//     3: "chillak",
//     4: "qarg‘a"
// };

// if (qiymatlar[N] && turlar[M]) {
//     console.log(qiymatlar[N] + " " + turlar[M]);
// } else {
//     console.log("Noto‘g‘ri qiymat kiritildi!");
// }
// Case10. O`quv masalalarini aniqlovchi 10-40 gacha butun son berilgan. Son
// kiritilganda unga mos so`zlarda ifodalovchi programma tuzilsin. ("yigirmata
// masala", "o`n uchta masala" va h.k.)
// let n = 23; // 10 ≤ n ≤ 40

// let birliklar = {
//     0: "",
//     1: "bir",
//     2: "ikki",
//     3: "uch",
//     4: "to‘rt",
//     5: "besh",
//     6: "olti",
//     7: "yetti",
//     8: "sakkiz",
//     9: "to‘qqiz"
// };

// let onlar = {
//     1: "o‘n",
//     2: "yigirma",
//     3: "o‘ttiz",
//     4: "qirq"
// };

// if (n >= 10 && n <= 40) {
//     let on = Math.floor(n / 10);
//     let bir = n % 10;

//     let natija = "";

//     if (n === 40) {
//         natija = "qirq";
//     } else if (n < 20) {
//         natija = onlar[1] + (bir > 0 ? " " + birliklar[bir] : "");
//     } else {
//         natija = onlar[on] + (bir > 0 ? " " + birliklar[bir] : "");
//     }

//     console.log(natija + "ta masala");
// } else {
//     console.log("Noto‘g‘ri son kiritildi!");
// }
// Case11. 100-999 gacha oraliqdagi sonlarni so'zlarda ifodalovchi programma
// tuzilsin. (masalan: 123- "bir yuz yigirma uch").
// let n = 123; // 100 ≤ n ≤ 999

// let birliklar = {
//     0: "",
//     1: "bir",
//     2: "ikki",
//     3: "uch",
//     4: "to‘rt",
//     5: "besh",
//     6: "olti",
//     7: "yetti",
//     8: "sakkiz",
//     9: "to‘qqiz"
// };

// let onlar = {
//     0: "",
//     1: "o‘n",
//     2: "yigirma",
//     3: "o‘ttiz",
//     4: "qirq",
//     5: "ellik",
//     6: "oltmish",
//     7: "yetmish",
//     8: "sakson",
//     9: "to‘qson"
// };

// if (n >= 100 && n <= 999) {
//     let yuz = Math.floor(n / 100);
//     let on = Math.floor((n % 100) / 10);
//     let bir = n % 10;

//     let natija = birliklar[yuz] + " yuz";

//     if (on > 0) {
//         natija += " " + onlar[on];
//     }

//     if (bir > 0) {
//         natija += " " + birliklar[bir];
//     }

//     console.log(natija);
// } else {
//     console.log("Noto‘g‘ri son kiritildi!");
// }
// Case12. Sharq kalendarida 60 yillik davr qabul qilingan. Yil muchali 5 ta rang
// (yashil, qizil, sariq, oq va qora) va 12 ta hayvon (sichqon, sigir, yo'lbars, quyon,
// ajdar, ilon, ot, qo`y, maymun, tovuq, it va to’ngizlardan) nomlarining
// kombinatsiyasidan kelib chiqadi. Yilning raqamiga qarab uning muchalini
// aniqlovchi programma tuzilsin. 1984-davr boshi: "Yashil sichqon yili".
// let year = 2026; // istalgan yil

// let ranglar = ["yashil", "qizil", "sariq", "oq", "qora"];
// let hayvonlar = [
//     "sichqon", "sigir", "yo‘lbars", "quyon",
//     "ajdar", "ilon", "ot", "qo‘y",
//     "maymun", "tovuq", "it", "to‘ngiz"
// ];

// // 1984 yil - boshlanish nuqta
// let diff = year - 1984;

// // Hayvon aniqlash (12 yil sikl)
// let hayvonIndex = ((diff % 12) + 12) % 12;

// // Rang aniqlash (har rang 2 yil davom etadi)
// let rangIndex = Math.floor((((diff % 10) + 10) % 10) / 2);

// console.log(ranglar[rangIndex] + " " + hayvonlar[hayvonIndex] + " yili");
