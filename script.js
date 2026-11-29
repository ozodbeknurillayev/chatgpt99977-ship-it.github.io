const translations = {
en: {
navAbout:"About",navProjects:"Projects",navContact:"Contact",languageLabel:"Language",
eyebrow:"OFFICIAL PERSONAL PROFILE",role:"Founder of OZODIUM",
intro:"Welcome to my official profile. Here you can learn about me and follow the OZODIUM project.",
aboutButton:"About me",projectsButton:"View project",aboutEyebrow:"01 / BIOGRAPHY",aboutTitle:"About me",
bio:"I am Ozodbek Nurillayev, Founder of OZODIUM — an independent technology initiative. This website is my official public profile and a place to share information about my work and projects.",
factName:"Name",factRole:"Role",factRoleValue:"Founder of OZODIUM",factProject:"Featured project",
projectsEyebrow:"02 / SELECTED WORK",projectsTitle:"Project",projectKicker:"OZODIUM / PROJECT 01",
projectDescription:"An independent project focused on learning and analyzing information from publicly available sources, with an emphasis on responsible and ethical use.",
projectStatus:"Project in development",contactEyebrow:"03 / CONNECT",contactTitle:"Professional contact",
contactText:"For professional inquiries and project-related communication, use the official contact details published here.",
contactPlaceholder:"Contact links will be added after they are confirmed.",rights:"All rights reserved."
},
uz: {
navAbout:"Men haqimda",navProjects:"Loyihalar",navContact:"Aloqa",languageLabel:"Til",
eyebrow:"RASMIY SHAXSIY PROFIL",role:"OZODIUM asoschisi",
intro:"Rasmiy profilimga xush kelibsiz. Bu yerda men va OZODIUM loyihasi haqida ma’lumot olishingiz mumkin.",
aboutButton:"Men haqimda",projectsButton:"Loyihani ko‘rish",aboutEyebrow:"01 / BIOGRAFIYA",aboutTitle:"Men haqimda",
bio:"Men Ozodbek Nurillayev, OZODIUM mustaqil texnologik tashabbusi asoschisiman. Ushbu sayt mening rasmiy ochiq profilim hamda faoliyatim va loyihalarim haqida ma’lumot berish uchun yaratilgan.",
factName:"Ism",factRole:"Maqom",factRoleValue:"OZODIUM asoschisi",factProject:"Asosiy loyiha",
projectsEyebrow:"02 / LOYIHALAR",projectsTitle:"Loyiha",projectKicker:"OZODIUM / 01-LOYIHA",
projectDescription:"Ochiq manbalarda mavjud ma’lumotlarni o‘rganish va tahlil qilishga yo‘naltirilgan mustaqil loyiha. Unda mas’uliyatli va axloqiy foydalanishga e’tibor qaratiladi.",
projectStatus:"Ishlab chiqilmoqda",contactEyebrow:"03 / ALOQA",contactTitle:"Professional aloqa",
contactText:"Professional murojaatlar va loyiha bo‘yicha muloqot uchun shu yerda e’lon qilingan rasmiy aloqa ma’lumotlaridan foydalaning.",
contactPlaceholder:"Aloqa havolalari tasdiqlangandan keyin qo‘shiladi.",rights:"Barcha huquqlar himoyalangan."
},
tr: {
navAbout:"Hakkımda",navProjects:"Projeler",navContact:"İletişim",languageLabel:"Dil",
eyebrow:"RESMÎ KİŞİSEL PROFİL",role:"OZODIUM Kurucusu",
intro:"Resmî profilime hoş geldiniz. Burada kendim ve OZODIUM projesi hakkında bilgi edinebilirsiniz.",
aboutButton:"Hakkımda",projectsButton:"Projeyi görüntüle",aboutEyebrow:"01 / BİYOGRAFİ",aboutTitle:"Hakkımda",
bio:"Ben Ozodbek Nurillayev, bağımsız teknoloji girişimi OZODIUM'un kurucusuyum. Bu web sitesi resmî herkese açık profilimdir ve çalışmalarım ile projelerim hakkında bilgi paylaşmak için hazırlanmıştır.",
factName:"Ad",factRole:"Görev",factRoleValue:"OZODIUM Kurucusu",factProject:"Öne çıkan proje",
projectsEyebrow:"02 / PROJELER",projectsTitle:"Proje",projectKicker:"OZODIUM / PROJE 01",
projectDescription:"Herkese açık kaynaklardaki bilgileri öğrenmeye ve analiz etmeye odaklanan bağımsız bir proje. Sorumlu ve etik kullanıma önem verir.",
projectStatus:"Geliştirme aşamasında",contactEyebrow:"03 / İLETİŞİM",contactTitle:"Profesyonel iletişim",
contactText:"Profesyonel sorular ve proje iletişimi için burada yayımlanan resmî iletişim bilgilerini kullanın.",
contactPlaceholder:"İletişim bağlantıları doğrulandıktan sonra eklenecektir.",rights:"Tüm hakları saklıdır."
}
};
const selector=document.getElementById("language");
function setLanguage(lang){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{
   const key=el.dataset.i18n;
   if(translations[lang][key]) el.textContent=translations[lang][key];
 });
 try{localStorage.setItem("ozodium-language",lang)}catch(e){}
}
selector.addEventListener("change",e=>setLanguage(e.target.value));
let initial="en";try{initial=localStorage.getItem("ozodium-language")||"en"}catch(e){}
selector.value=initial;setLanguage(initial);
document.getElementById("year").textContent=new Date().getFullYear();
