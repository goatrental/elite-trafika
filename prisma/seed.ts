import path from "path";
process.env.DATABASE_URL = "file:" + path.resolve(__dirname, "../prisma/dev.db");

import { PrismaClient } from "../src/generated/prisma/client.js";

const prisma = new PrismaClient();

const products = [
  { name: "OG Kush Květ", description: "Klasický indica-dominant hybrid, zemitá & borová vůně", price: "250 Kč/g", category: "cannabis", subcategory: "Květy", badge: "Oblíbené", stock: 45 },
  { name: "Sour Diesel", description: "Energizující sativa, diesel & citrusové tóny", price: "280 Kč/g", category: "cannabis", subcategory: "Květy", badge: "Top Shelf", stock: 30 },
  { name: "Blue Dream Joint", description: "Vyvážený hybrid, sladká borůvková chuť, 1g joint", price: "150 Kč", category: "cannabis", subcategory: "Jointy", badge: "", stock: 60 },
  { name: "CBD Olej 30ml", description: "Full-spectrum CBD, 1000mg, přírodní příchuť", price: "890 Kč", category: "cannabis", subcategory: "CBD Oleje", badge: "", stock: 25 },
  { name: "THC Gummies 10ks", description: "Mix ovocných příchutí, 10mg na kus", price: "350 Kč", category: "cannabis", subcategory: "Edibles", badge: "Novinka", stock: 40 },
  { name: "Granddaddy Purple", description: "Relaxační indica, hroznové & borůvkové aroma", price: "260 Kč/g", category: "cannabis", subcategory: "Květy", badge: "", stock: 35 },
  { name: "Jack Herer", description: "Kreativní sativa, kořeněná borová příchuť", price: "290 Kč/g", category: "cannabis", subcategory: "Květy", badge: "Premium", stock: 20 },
  { name: "Moon Rocks", description: "Květ + olej + kief, ultra silné", price: "450 Kč/g", category: "cannabis", subcategory: "Květy", badge: "Fire", stock: 15 },
  { name: "Absint Green Fairy 70%", description: "Tradiční český absint, recept s pelyňkem", price: "690 Kč", category: "lihoviny", subcategory: "Absint", badge: "Bestseller", stock: 18 },
  { name: "Absint Red 60%", description: "Kořeněný skořicový absint, hladký dojem", price: "590 Kč", category: "lihoviny", subcategory: "Absint", badge: "", stock: 22 },
  { name: "Jack Daniel's Tennessee", description: "Klasická americká whiskey, 700ml", price: "650 Kč", category: "lihoviny", subcategory: "Whiskey", badge: "", stock: 15 },
  { name: "Havana Club 7 Años", description: "Prémiový kubánský rum, zráno 7 let", price: "720 Kč", category: "lihoviny", subcategory: "Rum", badge: "", stock: 12 },
  { name: "Absolut Vodka 1L", description: "Švédská vodka, čistá & hladká", price: "420 Kč", category: "lihoviny", subcategory: "Vodka", badge: "", stock: 30 },
  { name: "Hendrick's Gin", description: "Skotský gin, okurka & růže", price: "890 Kč", category: "lihoviny", subcategory: "Gin", badge: "Premium", stock: 10 },
  { name: "Jägermeister 700ml", description: "56 bylin & koření, německá klasika", price: "490 Kč", category: "lihoviny", subcategory: "Likéry", badge: "", stock: 25 },
  { name: "Becherovka Original", description: "Český bylinný likér, skořice & anýz", price: "320 Kč", category: "lihoviny", subcategory: "Likéry", badge: "", stock: 35 },
  { name: "Pilsner Urquell 500ml", description: "Originální český plzeň, zlatý & svěží", price: "45 Kč", category: "pivo", subcategory: "České klasiky", badge: "Klasika", stock: 120 },
  { name: "Kozel Černý 500ml", description: "Český tmavý ležák, karamel & slad", price: "39 Kč", category: "pivo", subcategory: "České klasiky", badge: "", stock: 100 },
  { name: "Brewdog Punk IPA", description: "Skotská IPA, tropický chmel, 330ml", price: "89 Kč", category: "pivo", subcategory: "IPA", badge: "", stock: 48 },
  { name: "Guinness Draught 440ml", description: "Irský dry stout, krémový & hladký", price: "95 Kč", category: "pivo", subcategory: "Stout", badge: "", stock: 36 },
  { name: "Staropramen Nefil. 500ml", description: "Nefiltrovaný český ležák, plná chuť", price: "42 Kč", category: "pivo", subcategory: "České klasiky", badge: "", stock: 80 },
  { name: "Hoegaarden White 330ml", description: "Belgické pšeničné pivo, koriandr & pomeranč", price: "75 Kč", category: "pivo", subcategory: "Import", badge: "Import", stock: 40 },
  { name: "Budvar Original 500ml", description: "Český prémiový ležák, Budweiser Budvar", price: "45 Kč", category: "pivo", subcategory: "Ležák", badge: "", stock: 90 },
  { name: "Matuška Raptor IPA 330ml", description: "České řemeslné IPA, tropické tóny", price: "79 Kč", category: "pivo", subcategory: "IPA", badge: "", stock: 30 },
  { name: "Marlboro Gold", description: "Jemná chuť, 20 cigaret", price: "140 Kč", category: "cigarety", subcategory: "Cigarety", badge: "", stock: 200 },
  { name: "Camel Blue", description: "Mírné & vyvážené, 20 kusů", price: "135 Kč", category: "cigarety", subcategory: "Cigarety", badge: "", stock: 180 },
  { name: "Lucky Strike Click", description: "Kapsle filtr, svěží mentol", price: "145 Kč", category: "cigarety", subcategory: "Cigarety", badge: "Oblíbené", stock: 150 },
  { name: "Tabák na balení 30g", description: "American Spirit organický blend", price: "280 Kč", category: "cigarety", subcategory: "Tabák", badge: "", stock: 60 },
  { name: "IQOS TEREA náplně", description: "Zahřívaný tabák, různé příchutě", price: "150 Kč/bal", category: "cigarety", subcategory: "Vape sety", badge: "", stock: 80 },
  { name: "RAW Classic Papírky", description: "Nerafinované papírky, king size", price: "55 Kč", category: "cigarety", subcategory: "Papírky", badge: "", stock: 300 },
  { name: "Winston Red", description: "Plná chuť, 20 kusů", price: "130 Kč", category: "cigarety", subcategory: "Cigarety", badge: "", stock: 160 },
  { name: "OCB Slim Filtry", description: "Ultra-slim filtry, 120 kusů", price: "45 Kč", category: "cigarety", subcategory: "Papírky", badge: "", stock: 250 },
  { name: "ELFBAR BC5000", description: "Jednorázový vape, 5000 potahů, více příchutí", price: "290 Kč", category: "vape", subcategory: "Mody", badge: "Hit", stock: 75 },
  { name: "Tyson 2.0 Heavy Weight", description: "7000 potahů, Mike Tyson signature edice", price: "390 Kč", category: "vape", subcategory: "Mody", badge: "Tyson", stock: 50 },
  { name: "VAPORESSO XROS 4", description: "Pod systém, nastavitelný airflow, 1000mAh", price: "890 Kč", category: "vape", subcategory: "Sety", badge: "", stock: 20 },
  { name: "SMOK Nord 5 Kit", description: "Pod mod set, 80W, 2000mAh baterie", price: "1 090 Kč", category: "vape", subcategory: "Sety", badge: "", stock: 15 },
  { name: "Lost Mary MO5000", description: "Jednorázový mesh coil, 5000 potahů", price: "270 Kč", category: "vape", subcategory: "Mody", badge: "", stock: 65 },
  { name: "Náhradní coily 5ks", description: "Kompatibilní se SMOK/Vaporesso, 0.8Ω", price: "250 Kč", category: "vape", subcategory: "Coily", badge: "", stock: 100 },
  { name: "E-Liquid 60ml", description: "Prémiový juice, 3mg nik, ovocné příchutě", price: "220 Kč", category: "vape", subcategory: "Tanky", badge: "", stock: 90 },
  { name: "18650 Baterie pár", description: "Samsung 25R, 2500mAh, high drain", price: "350 Kč", category: "vape", subcategory: "Baterie", badge: "", stock: 40 },
  { name: "Kovový drtič 4-dílný", description: "Titanový povrch, kief zásobník, 55mm", price: "250 Kč", category: "prislusenstvi", subcategory: "Drtiče", badge: "Bestseller", stock: 55 },
  { name: "Skleněný bong 30cm", description: "Borosilikátové sklo, ice catcher, 14mm joint", price: "890 Kč", category: "prislusenstvi", subcategory: "Bongy", badge: "", stock: 18 },
  { name: "Dřevěná dýmka Classic", description: "Ručně vyřezávaná, odnímatelná hlavička", price: "320 Kč", category: "prislusenstvi", subcategory: "Dýmky", badge: "", stock: 25 },
  { name: "Clipper zapalovače sada", description: "4 kusy, plnitelné, cannabis motivy", price: "150 Kč", category: "prislusenstvi", subcategory: "Zapalovače", badge: "", stock: 80 },
  { name: "Pachově odolný sáček", description: "Uhlíková výstelka, zamykatelný, střední", price: "420 Kč", category: "prislusenstvi", subcategory: "Úložné boxy", badge: "", stock: 30 },
  { name: "Rolling Tray velký", description: "Kovový tác, zaoblené hrany, potisk", price: "220 Kč", category: "prislusenstvi", subcategory: "Drtiče", badge: "", stock: 40 },
  { name: "Dab Tool sada", description: "Nerezová ocel, 5 dílů, silikonová podložka", price: "320 Kč", category: "prislusenstvi", subcategory: "Dýmky", badge: "Novinka", stock: 35 },
  { name: "Dózy na bylinky 3ks", description: "UV-odolné sklo, vzduchotěsný uzávěr", price: "350 Kč", category: "prislusenstvi", subcategory: "Úložné boxy", badge: "", stock: 45 },
  { name: "Tyson 2.0 Toad", description: "Indica hybrid, hluboká relaxace, zemité tóny", price: "350 Kč/g", category: "tyson-cannabis", subcategory: "Květy", badge: "Legendární", stock: 20 },
  { name: "Tyson 2.0 Knockout OG", description: "Silná indica, knockoutový efekt, borové aroma", price: "380 Kč/g", category: "tyson-cannabis", subcategory: "Květy", badge: "Hit", stock: 15 },
  { name: "Dynamite Diesel Joint", description: "Předrolovaný 1g joint, sativa dominant", price: "200 Kč", category: "tyson-cannabis", subcategory: "Jointy", badge: "", stock: 40 },
  { name: "Iron Mike Pre-Roll 3pk", description: "3x 0.5g jointy, mix odrůd", price: "450 Kč", category: "tyson-cannabis", subcategory: "Jointy", badge: "Balení", stock: 25 },
  { name: "Tyson Bites Edibles", description: "THC gummies, 10ks, ovocné příchutě, 10mg/ks", price: "490 Kč", category: "tyson-cannabis", subcategory: "Edibles", badge: "Oblíbené", stock: 35 },
  { name: "Undisputed OG", description: "Klasická OG genetics, citrus & zemitá chuť", price: "320 Kč/g", category: "tyson-cannabis", subcategory: "Květy", badge: "", stock: 18 },
  { name: "Tyson 2.0 Heavy Weight 7000", description: "7000 potahů, nabíjecí, 15 příchutí", price: "390 Kč", category: "tyson-vapes", subcategory: "Jednorázové", badge: "Bestseller", stock: 60 },
  { name: "Tyson Round 2 Disposable", description: "Jednorázový, 5000 potahů, ovocné příchutě", price: "320 Kč", category: "tyson-vapes", subcategory: "Jednorázové", badge: "", stock: 45 },
  { name: "Iron Mike Watermelon", description: "Vodní meloun příchuť, 7000 potahů", price: "390 Kč", category: "tyson-vapes", subcategory: "Příchutě", badge: "Novinka", stock: 35 },
  { name: "Tyson Knockout Grape", description: "Hroznová příchuť, silný hit, 7000 potahů", price: "390 Kč", category: "tyson-vapes", subcategory: "Příchutě", badge: "", stock: 30 },
  { name: "Tyson 2.0 Mango", description: "Tropické mango, hladký potah", price: "390 Kč", category: "tyson-vapes", subcategory: "Příchutě", badge: "", stock: 40 },
  { name: "Tyson Cool Mint", description: "Chladivý mentol, osvěžující, 7000 potahů", price: "390 Kč", category: "tyson-vapes", subcategory: "Příchutě", badge: "Oblíbené", stock: 50 },
  { name: "Tyson 2.0 Tričko", description: "Oficiální logo tričko, 100% bavlna, černé", price: "890 Kč", category: "tyson-merch", subcategory: "Oblečení", badge: "Official", stock: 30 },
  { name: "Tyson Kovový Drtič", description: "4-dílný, Tyson 2.0 branding, 55mm", price: "450 Kč", category: "tyson-merch", subcategory: "Příslušenství", badge: "", stock: 25 },
  { name: "Iron Mike Kšiltovka", description: "Snapback, vyšité logo, černá/zlatá", price: "690 Kč", category: "tyson-merch", subcategory: "Oblečení", badge: "Limitovaná", stock: 15 },
  { name: "Tyson Rolling Tray", description: "Kovový tác, Tyson 2.0 potisk, velký", price: "350 Kč", category: "tyson-merch", subcategory: "Příslušenství", badge: "", stock: 20 },
  { name: "Knockout Zapalovač", description: "Plnitelný Clipper, Tyson edice", price: "120 Kč", category: "tyson-merch", subcategory: "Příslušenství", badge: "", stock: 50 },
  { name: "Tyson 2.0 Mikina", description: "Hoodie, heavy cotton, vyšité logo", price: "1 490 Kč", category: "tyson-merch", subcategory: "Oblečení", badge: "Premium", stock: 10 },
];

async function main() {
  await prisma.product.deleteMany();
  for (const p of products) {
    await prisma.product.create({ data: p });
  }
  console.log(`Seeded ${products.length} products`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
