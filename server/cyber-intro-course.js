export const cyberIntroCourse={
  title:'Кибер аюулгүй байдал гэж юу вэ?',
  description:'15 интерактив слайдаар кибер аюулгүй байдлын суурь ойлголт, нууц үг, фишинг, MFA, нөөцлөлт болон ослын үед хийх алхмыг сурна.',
  duration:'25–30 мин',level:'Анхан · Дунд',category:'Кибер аюулгүй байдлын суурь сургалт',accent:'#52e3ff',image_url:'/images/topic-11.svg',
  content:[{title:'Кибер аюулгүй байдал гэж юу вэ?',text:'15 слайдыг дарааллаар үзэж, интерактив дасгалуудыг хийгээрэй. Онолоо дуусгаад шалгалтад шилжинэ.',presentation:'cyber-intro',icon:'shield'}],
  cases:[],
  objectives:['Нууцлал, бүрэн бүтэн байдал, хүртээмжийн ялгааг таних.','Фишинг болон бүртгэл алдагдах эрсдэлийг бууруулах.','Төхөөрөмж, өгөгдлөө хамгаалж, сэжигтэй үед зөв арга хэмжээ авах.'],
  summary:['Бүртгэл бүрд урт, өөр нууц үг болон MFA ашигла.','Сэжигтэй хүсэлтийг албан ёсны өөр сувгаар шалга.','Шинэчлэлт, нөөцлөлт, төхөөрөмжийн түгжээг тогтмол хэрэглэ.','Осол гарвал холболтыг тасалж, хариуцсан багт даруй мэдэгд.'],
  quiz:[
    {question:'CIA гурвалын нууцлал гэдэг нь юу вэ?',options:['Зөвхөн эрх бүхий хүн мэдээллийг харах','Бүх мэдээллийг нийтэд нээлттэй болгох','Системийг үргэлж унтраалттай байлгах'],answer:0,explain:'Нууцлал нь мэдээлэлд зөвхөн эрхтэй хүн хандахыг хамгаална.'},
    {question:'Бүртгэл бүрийн нууц үгээ хэрхэн сонгох вэ?',options:['Бүгдэд ижил нууц үг','Нэр, төрсөн оноо ашиглах','Урт, бүртгэл бүрд өөр нууц үг'],answer:2,explain:'Давтагдаагүй урт нууц үг нь нэг бүртгэл алдагдахад бусад бүртгэлд учрах эрсдэлийг багасгана.'},
    {question:'Яаралтай нууц код нэхсэн зурвас ирвэл яах вэ?',options:['Кодоо шууд өгөх','Өмнө мэддэг албан ёсны өөр сувгаар баталгаажуулах','Зурвасын холбоосоор нэвтрэх'],answer:1,explain:'Танил нэр, зураг нь баталгаа биш. Кодоо өгөхгүй, өөр сувгаар шалгана.'},
    {question:'MFA-ийн зөв жишээ аль вэ?',options:['Хоёр өөр нууц үг','Нууц үг болон өөрийн хамгаалалтын түлхүүр','Нэр болон төрсөн он'],answer:1,explain:'Мэддэг зүйл ба эзэмшдэг зүйл гэсэн хоёр өөр хүчин зүйлийг хослуулна.'},
    {question:'Нөөц хуулбар ажиллаж байгааг яаж батлах вэ?',options:['Нөөцлөх аппын дүрсийг харах','Нэг диск дээр өөр хавтас үүсгэх','Нөөцийн огноог шалгаж, сэргээх туршилт хийх'],answer:2,explain:'Хуулбар байгаа төдийгүй зөв хувилбарыг сэргээж чаддаг байх хэрэгтэй.'},
    {question:'Файл түгжигдэж мөнгө нэхсэн зурвас гарвал эхлээд яах вэ?',options:['Сүлжээнээс салгаж, хариуцсан багт мэдэгдэх','Мөнгийг даруй төлөх','Сэжигтэй файлыг дахин нээх'],answer:0,explain:'Тархалтыг хязгаарлаж, хариуцсан багт баримттай нь шуурхай мэдэгдэнэ.'}
  ]
}

// One atomic insert makes repeated starts safe, while preserving administrator edits and progress.
export async function ensureCyberIntroCourse(db){
  const c=cyberIntroCourse
  const values=[c.title,c.description,c.duration,c.level,c.category,c.accent,JSON.stringify(c.content),JSON.stringify(c.cases),JSON.stringify(c.quiz),c.image_url,JSON.stringify(c.objectives),JSON.stringify(c.summary),c.title,'%"presentation":"cyber-intro"%']
  await db.run(`INSERT INTO lessons(title,description,duration,level,category,video_url,accent,content_json,cases_json,quiz_json,image_url,objectives_json,summary_json)
    SELECT ?,?,?,?,?,'',?,?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title=? OR content_json LIKE ?)`,values)
}
