const lessons = {
  1:{
    title:"ما هي البرمجة؟",
    text:"البرمجة هي عملية إعطاء أوامر للكمبيوتر لحل مشكلة أو تنفيذ مهمة."
  },
  2:{
    title:"الخوارزميات",
    text:"الخوارزمية هي خطوات مرتبة لحل مشكلة، مثل طريقة تحضير الشاي."
  },
  3:{
    title:"المتغيرات وأنواع البيانات",
    text:"المتغير هو مكان لحفظ القيم، مثل العمر أو الاسم، وأنواع البيانات مثل: رقم، نص..."
  },
  4:{
    title:"الجمل الشرطية",
    text:"الشرط مثل: إذا كانت الحرارة مرتفعة → شغل المكيف."
  },
  5:{
    title:"الحلقات التكرارية",
    text:"التكرار مثل قولك للروبوت: تحرك 5 خطوات للأمام."
  }
};

function openLesson(num){
  document.getElementById("lessonModal").style.display = "flex";
  document.getElementById("lessonTitle").innerText = lessons[num].title;
  document.getElementById("lessonText").innerText = lessons[num].text;
}

function closeLesson(){
  document.getElementById("lessonModal").style.display = "none";
}
