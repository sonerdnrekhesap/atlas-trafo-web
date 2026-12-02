/* Content shown in the detail windows (certificates, projects, references).
   Edit this file to add real documents and customers.

   CERTIFICATES  Set `file` to a PDF or image inside the docs/ folder, e.g. file:'docs/iso-9001.pdf'.
                 With `file:null` the window shows "Certificate copy available on request".
   REFERENCES    Add one object per customer to `references`. The References section on the page
                 appears automatically as soon as the list is not empty. Example:
                 {customer:'Example Energy B.V.', country:'Netherlands', year:2026, product:'Distribution',
                  kva:2500, img:'assets/img-17.jpg',
                  note:{en:'Two 2.5 MVA units delivered to ...', tr:'... teslim edilen iki adet 2,5 MVA ünite'}}
*/
const CONTENT={
  certs:{
    kema:{tag:'KEMA',std:'KEMA',file:null,
      en:{kicker:'Type tested',title:'KEMA type tests',body:'Our transformer designs passed KEMA type tests in 2017. Type tests are carried out in an independent laboratory and show that a design meets the required standards before it goes into series production.'},
      tr:{kicker:'Tip testli',title:'KEMA tip testleri',body:'Transformatör tasarımlarımız 2017\'de KEMA tip testlerini geçti. Tip testleri bağımsız bir laboratuvarda yapılır ve bir tasarımın seri üretime geçmeden önce gerekli standartları karşıladığını gösterir.'}},
    iso9001:{tag:'ISO 9001',std:'ISO 9001',file:'docs/iso-9001.pdf',
      en:{kicker:'Quality',title:'ISO 9001:2015 quality management',body:'The international standard for quality management systems. It defines how we plan, control and continuously improve the quality of our products and processes, from the order to the delivery. Issued by IQR International Certification Services LLC (certificate no. QMS-010395), valid until 31 August 2027.'},
      tr:{kicker:'Kalite',title:'ISO 9001:2015 kalite yönetimi',body:'Kalite yönetim sistemleri için uluslararası standart. Siparişten teslimata kadar ürün ve süreçlerimizin kalitesini nasıl planladığımızı, kontrol ettiğimizi ve sürekli iyileştirdiğimizi tanımlar. Belgeyi veren kuruluş IQR International Certification Services LLC (belge no: QMS-010395), geçerlilik tarihi 31 Ağustos 2027.'}},
    iso14001:{tag:'ISO 14001',std:'ISO 14001',file:'docs/iso-14001.pdf',
      en:{kicker:'Environment',title:'ISO 14001:2015 environmental management',body:'The international standard for environmental management systems. It covers how we manage and reduce our environmental impact in production, such as waste, emissions and resource use. Issued by IQR International Certification Services LLC (certificate no. EMS-010395), valid until 31 August 2027.'},
      tr:{kicker:'Çevre',title:'ISO 14001:2015 çevre yönetimi',body:'Çevre yönetim sistemleri için uluslararası standart. Üretimdeki atık, emisyon ve kaynak kullanımı gibi çevresel etkilerimizi nasıl yönettiğimizi ve azalttığımızı kapsar. Belgeyi veren kuruluş IQR International Certification Services LLC (belge no: EMS-010395), geçerlilik tarihi 31 Ağustos 2027.'}},
    iso45001:{tag:'ISO 45001',std:'ISO 45001',file:'docs/iso-45001.pdf',
      en:{kicker:'Health and safety',title:'ISO 45001:2018 health and safety',body:'The international standard for occupational health and safety management. It sets the framework that keeps everyone on our shop floor and site safe. Issued by QRS Certification (Kayra Patent Uluslararası Belgelendirme Hizmetleri Ltd. Şti.), certificate no. HSMS-23-0509-ATL, valid until 27 August 2027.'},
      tr:{kicker:'İş sağlığı ve güvenliği',title:'ISO 45001:2018 iş sağlığı ve güvenliği',body:'İş sağlığı ve güvenliği yönetimi için uluslararası standart. Üretim sahamızda ve tesisimizde herkesin güvenliğini sağlayan çerçeveyi belirler. Belgeyi veren kuruluş QRS Certification (Kayra Patent Uluslararası Belgelendirme Hizmetleri Ltd. Şti.), belge no: HSMS-23-0509-ATL, geçerlilik tarihi 27 Ağustos 2027.'}},
    iso50001:{tag:'ISO 50001',std:'ISO 50001',file:'docs/iso-50001.pdf',
      en:{kicker:'Energy',title:'ISO 50001:2018 energy management',body:'The international standard for energy management systems. It helps us measure, monitor and reduce the energy used in our production. Issued by QRS Certification (Kayra Patent Uluslararası Belgelendirme Hizmetleri Ltd. Şti.), certificate no. EYS-24-2505-ATL, valid until 24 May 2027.'},
      tr:{kicker:'Enerji',title:'ISO 50001:2018 enerji yönetimi',body:'Enerji yönetim sistemleri için uluslararası standart. Üretimde kullanılan enerjiyi ölçmemize, izlememize ve azaltmamıza yardımcı olur. Belgeyi veren kuruluş QRS Certification (Kayra Patent Uluslararası Belgelendirme Hizmetleri Ltd. Şti.), belge no: EYS-24-2505-ATL, geçerlilik tarihi 24 Mayıs 2027.'}},
    iso17025:{tag:'ISO 17025',std:'ISO 17025',file:null,
      en:{kicker:'Test laboratory',title:'ISO 17025 test laboratory',body:'The international standard for the competence of testing laboratories. Our laboratory was accredited by TÜRKAK in 2024, and IEC 60076 tests are performed under this accredited system.'},
      tr:{kicker:'Test laboratuvarı',title:'ISO 17025 test laboratuvarı',body:'Test laboratuvarlarının yeterliliği için uluslararası standart. Laboratuvarımız 2024\'te TÜRKAK tarafından akredite edildi ve IEC 60076 testleri bu akredite sistem altında yapılır.'}}
  },
  projects:{
    p75:{img:'assets/img-15.jpg',kva:7500,specs:[['Rated power','7.5 MVA'],['Regulation','On-load tap changer']],
      en:{title:'7.5 MVA transformer',body:'A 7.5 MVA power transformer with an on-load tap changer for voltage regulation under load.'},
      tr:{title:'7,5 MVA transformatör',body:'Yük altında gerilim regülasyonu için yük altında kademe değiştiricili 7,5 MVA güç transformatörü.'}},
    p55:{img:'assets/img-16.jpg',kva:5500,specs:[['Rated power','5.5 MVA'],['Feature','Cable box design']],
      en:{title:'5.5 MVA transformer',body:'A 5.5 MVA transformer with cable box terminations.'},
      tr:{title:'5,5 MVA transformatör',body:'Kablo kutulu bağlantılara sahip 5,5 MVA transformatör.'}},
    p525:{img:'assets/img-11.jpg',kva:5250,hv:20,lv:0.8,specs:[['Rated power','5.25 MVA'],['Voltage','20 / 0.8-0.8 kV']],
      en:{title:'5.25 MVA transformer',body:'A 5.25 MVA transformer with a 20 kV high-voltage winding and two 0.8 kV low-voltage windings.'},
      tr:{title:'5,25 MVA transformatör',body:'20 kV yüksek gerilim sargılı ve iki adet 0,8 kV alçak gerilim sargılı 5,25 MVA transformatör.'}},
    series:{img:'assets/img-17.jpg',specs:[['Range','50 – 2,500 kVA'],['Feature','Distribution, ready to ship']],
      en:{title:'Distribution series',body:'Distribution transformers from our series production, ready to ship.'},
      tr:{title:'Dağıtım serisi',body:'Seri üretimimizden, sevkiyata hazır dağıtım transformatörleri.'}}
  },
  references:[]
};
