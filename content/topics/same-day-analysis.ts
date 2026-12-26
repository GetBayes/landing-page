import type { Topic } from "../types";

// Targets urgent queries ("aynı gün", "acil", "savunmam yaklaşıyor"). Says
// plainly when the clock starts and what does not fit in a day: an
// unqualified same-day promise would be the thing readers catch us on.
const sameDayAnalysis: Topic = {
  key: "same-day-analysis",
  kind: "service",
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  serviceType: "Same-Day Thesis Statistical Analysis",
  related: ["thesis-statistics", "pricing", "sample-report", "spss-analysis", "analysis-process-case", "comparison"],
  locales: {
    tr: {
      metaTitle: "Aynı Gün Tez İstatistik Analizi — Acil SPSS Analizi | GetBayes",
      metaDescription:
        "Tez istatistiğiniz acil mi? Verisi ve soruları net çalışmalarda raporu aynı gün teslim ediyoruz. Hangi analizler aynı güne yetişir, hangileri yetişmez, ne göndermelisiniz?",
      headline: "Aynı Gün Tez İstatistik Analizi",
      lead: [
        "Evet, tez istatistik analizi aynı gün teslim edilebilir. GetBayes'te verisi ve araştırma soruları net olan çalışmaların raporu, fiyat onayından sonra aynı gün hazır olur. **Süre, siz veriyi gönderdiğinizde değil; veri tamamlanıp kapsam ve fiyat onaylandığında başlar.** Acil teslim için ek ücret almıyoruz.",
        "Her çalışma bir güne sığmaz. Yapısal eşitlik modeli, doğrulayıcı faktör analizi ve karma modeller gibi ileri yöntemlerde süreyi baştan birlikte planlarız. Aşağıda neyin yetiştiğini, neyin yetişmediğini ve zaman kaybetmemek için ne göndermeniz gerektiğini bulacaksınız.",
      ],
      audience: {
        heading: "Bu sayfa kimler için?",
        items: [
          "Savunma veya tez teslim tarihi birkaç gün içinde olanlar",
          "Danışmanı son anda ek analiz ya da farklı bir test isteyenler",
          "Hakem revizyonunu süresi içinde yetiştirmesi gereken yazarlar",
          "Anlaştığı kişi analizi zamanında teslim etmeyenler",
        ],
      },
      sections: [
        {
          type: "table",
          heading: "Hangi analizler aynı güne yetişir?",
          intro:
            "Verinin tam ve soruların net olduğu durum için genel bir rehberdir. Kesin süreyi verinizi gördükten sonra yazılı olarak söyleriz.",
          columns: ["Çalışma", "Aynı gün mü?", "Süreyi ne uzatır?"],
          rows: [
            ["Tanımlayıcı istatistikler ve grup karşılaştırmaları (t-testi, ANOVA, ki-kare)", "Genellikle evet", "Eksik grup bilgisi, tutarsız kodlama"],
            ["Korelasyon ve regresyon", "Genellikle evet", "Bağımlı değişkenin veya modelin netleşmemiş olması"],
            ["Ölçek puanlama ve güvenirlik (Cronbach alfa)", "Genellikle evet", "Ters maddelerin veya puanlama yönergesinin eksik olması"],
            ["Ön test-son test karşılaştırmaları, ANCOVA", "Çoğu zaman", "Ölçümlerin kişilerle eşleştirilememesi"],
            ["Faktör analizi (AFA/DFA), yapısal eşitlik modeli", "Birlikte planlanır", "Model kararları ve sizin onayınız gerekir"],
            ["Karma modeller, çok merkezli veya çok dosyalı veri", "Birlikte planlanır", "Veri birleştirme ve denetim zaman alır"],
          ],
        },
        {
          type: "steps",
          heading: "Zaman kaybetmemek için ne göndermelisiniz?",
          intro: "Gecikmelerin çoğu analizden değil, eksik bilgiden doğar. Şu dört şey baştan gelirse yazışma kısalır:",
          steps: [
            {
              title: "Veri dosyanız",
              description:
                "Excel, SPSS (.sav) veya CSV. Göndermeden önce ad, T.C. kimlik no, telefon ve hasta numarası gibi kişisel bilgileri çıkarın.",
            },
            {
              title: "Araştırma sorularınız",
              description: "Hipotezleriniz ya da neyi neyle karşılaştırmak istediğiniz. Hangi testin gerektiğini bilmeniz gerekmez.",
            },
            {
              title: "Kodların anlamı",
              description: "1 ve 2'nin neyi gösterdiği, ölçeklerin adı, alt boyutları ve ters puanlanan maddeleri.",
            },
            {
              title: "Tarihiniz ve formatınız",
              description: "Teslim gününüz, üniversitenizin yazım kılavuzu ve varsa danışmanınızın notları.",
            },
          ],
        },
        {
          type: "paragraphs",
          heading: "Aynı gün içinde neler yapılıyor?",
          body: [
            "Önce veriyi eksik değer, kodlama hatası ve imkânsız değerler açısından kontrol ederiz. Sonra araştırma sorularınıza uygun testleri seçer, varsayımlarını sınar ve analizi çalıştırırız. Son adımda rapordaki sayıları analiz çıktılarıyla karşılaştırırız.",
            "Elinize PDF ve Word rapor, tüm tabloların bulunduğu bir Excel dosyası ve her testin neden seçildiğini açıklayan bir yöntem belgesi geçer. Jüri \"neden bu test?\" dediğinde cevabınız hazır olur.",
          ],
        },
        {
          type: "bullets",
          heading: "Aciliyette bile yapmadıklarımız",
          items: [
            "**Varsayım kontrollerini atlamayız.** Hızlı ama savunulamayan bir analiz, jüride daha çok zaman kaybettirir.",
            "**\"Anlamlı çıkarırız\" demeyiz.** Sonucu veri belirler. Anlamlı çıkmayan bulguyu da doğru şekilde raporlarız.",
            "**Yetişmeyecek işe yetişir demeyiz.** Çalışmanız bir güne sığmıyorsa bunu iş başlamadan söyleriz.",
          ],
        },
      ],
      faqHeading: "Sıkça sorulan sorular",
      faq: [
        {
          question: "Savunmam yarın, analiz yetişir mi?",
          answer:
            "Veriniz tam ve kapsam temel testlerden oluşuyorsa çoğu zaman yetişir. Bekleme süresini kısaltmak için form yerine WhatsApp'tan yazın ve ilk mesajda savunma tarihinizi belirtin. Yetişmeyecekse bunu baştan söyleriz.",
        },
        {
          question: "Acil tez istatistik analizi daha mı pahalı?",
          answer:
            "Hayır. Fiyat çalışmanın kapsamına göre belirlenir, teslim süresine göre değişmez. Fiyatı iş başlamadan yazılı veririz ve revizyonlar ücretsizdir.",
        },
        {
          question: "Aynı gün teslim süresi ne zaman başlar?",
          answer:
            "Veri ve gerekli bilgiler tamamlanıp siz kapsamı ve fiyatı onayladığınızda başlar. Ön değerlendirmeyi en geç 24 saat içinde yaparız; acil olduğunu yazarsanız öne almaya çalışırız.",
        },
        {
          question: "Bu kadar hızlı yapılan analiz güvenilir mi?",
          answer:
            "Hız, tekrar eden veri temizleme ve tablo hazırlama adımlarını kendi araçlarımızla standartlaştırmamızdan geliyor. Varsayım kontrolü, test gerekçesi, etki büyüklüğü ve sayıların çıktıyla karşılaştırılması her raporda yapılır. Örnek raporumuzu inceleyerek kendiniz de değerlendirebilirsiniz.",
        },
        {
          question: "Verim dağınık, yine de aynı gün olur mu?",
          answer:
            "Küçük kodlama hataları ve yazım farkları genellikle engel olmaz, onları biz düzeltiriz. Eksik ölçümler, eşleşmeyen dosyalar veya anlamı belli olmayan kodlar ise sizden bilgi almamızı gerektirir ve süreyi uzatabilir.",
        },
        {
          question: "Danışmanım sonradan değişiklik isterse ne olur?",
          answer:
            "Aynı veri üzerindeki danışman, jüri ve hakem revizyonlarını ücretsiz yaparız. Yeni bir veri seti veya yeni bir araştırma sorusu gelirse kapsamı yeniden konuşuruz.",
        },
      ],
      cta: {
        heading: "Tarihiniz yakınsa hemen yazın",
        text: "Verinizi, araştırma sorularınızı ve teslim tarihinizi gönderin. Yetişip yetişmeyeceğini iş başlamadan söyleyelim.",
        button: "Ücretsiz Ön Değerlendirme Al",
        whatsapp: "WhatsApp ile Yazın",
      },
      relatedHeading: "İlgili hizmetler ve rehberler",
    },
    en: {
      metaTitle: "Same-Day Thesis Statistics — Urgent SPSS Analysis | GetBayes",
      metaDescription:
        "Thesis deadline close? When your data and questions are clear, we deliver the report the same day. See which analyses fit in a day, which don't, and what to send.",
      headline: "Same-Day Thesis Statistical Analysis",
      lead: [
        "Yes, thesis statistics can be delivered the same day. At GetBayes, when the data and research questions are clear, the report is ready on the day you approve the quote. **The clock starts when the data is complete and the scope and price are approved, not when you first send the file.** There is no rush fee.",
        "Not every study fits in a day. Advanced methods such as structural equation models, confirmatory factor analysis and mixed models are scheduled with you up front. Below you'll find what fits, what doesn't, and what to send so no time is lost.",
      ],
      audience: {
        heading: "Who is this page for?",
        items: [
          "Students whose defense or submission date is days away",
          "Anyone whose advisor asked for an extra analysis at the last minute",
          "Authors who need to return a reviewer revision on time",
          "Researchers whose previous analyst missed the deadline",
        ],
      },
      sections: [
        {
          type: "table",
          heading: "Which analyses fit in a day?",
          intro:
            "A general guide for complete data and clear questions. We confirm the exact timing in writing once we've seen your data.",
          columns: ["Study", "Same day?", "What slows it down"],
          rows: [
            ["Descriptives and group comparisons (t-test, ANOVA, chi-square)", "Usually yes", "Missing group information, inconsistent coding"],
            ["Correlation and regression", "Usually yes", "An undecided outcome variable or model"],
            ["Scale scoring and reliability (Cronbach's alpha)", "Usually yes", "Missing reverse-item list or scoring key"],
            ["Pretest-posttest comparisons, ANCOVA", "Most of the time", "Measurements that can't be matched to participants"],
            ["Factor analysis (EFA/CFA), structural equation models", "Scheduled with you", "Modelling decisions that need your approval"],
            ["Mixed models, multi-centre or multi-file data", "Scheduled with you", "Merging and checking the data takes time"],
          ],
        },
        {
          type: "steps",
          heading: "What to send so no time is lost",
          intro: "Most delays come from missing information, not from the analysis. These four things shorten the back-and-forth:",
          steps: [
            {
              title: "Your data file",
              description:
                "Excel, SPSS (.sav) or CSV. Remove personal details such as names, ID numbers, phone numbers and patient numbers first.",
            },
            {
              title: "Your research questions",
              description: "Your hypotheses, or what you want to compare with what. You don't need to know which test applies.",
            },
            {
              title: "What the codes mean",
              description: "What 1 and 2 stand for, and each scale's name, subscales and reverse-scored items.",
            },
            {
              title: "Your date and format",
              description: "Your deadline, your university's thesis guide and any notes from your advisor.",
            },
          ],
        },
        {
          type: "paragraphs",
          heading: "What happens during that day?",
          body: [
            "We first check the data for missing values, coding errors and impossible values. Then we choose the tests that fit your questions, check their assumptions and run the analysis. Finally, we compare the numbers in the report with the analysis output.",
            "You receive the report as PDF and Word, an Excel file with every table, and a methods document explaining why each test was chosen. When the committee asks \"why this test?\", you have the answer.",
          ],
        },
        {
          type: "bullets",
          heading: "What we won't do, even in a rush",
          items: [
            "**We don't skip assumption checks.** A fast analysis you can't defend costs more time in front of the committee.",
            "**We don't promise significance.** The data decides. We report non-significant findings properly too.",
            "**We don't say yes to a deadline we can't meet.** If your study doesn't fit in a day, we tell you before work starts.",
          ],
        },
      ],
      faqHeading: "Frequently asked questions",
      faq: [
        {
          question: "My defense is tomorrow. Can you make it?",
          answer:
            "If your data is complete and the scope is standard tests, most of the time yes. Message us on WhatsApp instead of using the form, and put your defense date in the first message. If it won't fit, we'll say so up front.",
        },
        {
          question: "Does urgent analysis cost more?",
          answer:
            "No. The price depends on the scope of the study, not on delivery speed. You get it in writing before work starts, and revisions are free.",
        },
        {
          question: "When does the same-day clock start?",
          answer:
            "When the data and required information are complete and you've approved the scope and price. The initial assessment takes at most 24 hours; if you tell us it's urgent, we try to move it forward.",
        },
        {
          question: "Can an analysis done this fast be trusted?",
          answer:
            "The speed comes from standardizing repetitive steps such as data cleaning and table preparation with our own tools. Assumption checks, test justification, effect sizes and checking numbers against the output happen in every report. You can judge for yourself from our sample report.",
        },
        {
          question: "My data is messy. Is same-day still possible?",
          answer:
            "Small coding errors and spelling differences usually aren't a problem; we fix them. Missing measurements, files that don't match or codes with no explanation mean we need information from you, which can take longer.",
        },
        {
          question: "What if my advisor asks for changes later?",
          answer:
            "Advisor, committee and reviewer revisions on the same data are free. If a new dataset or a new research question comes in, we discuss the scope again.",
        },
      ],
      cta: {
        heading: "Deadline close? Write to us now",
        text: "Send your data, research questions and deadline. We'll tell you whether it fits before any work starts.",
        button: "Get a Free Assessment",
        whatsapp: "Message on WhatsApp",
      },
      relatedHeading: "Related services and guides",
    },
  },
};

export default sameDayAnalysis;
