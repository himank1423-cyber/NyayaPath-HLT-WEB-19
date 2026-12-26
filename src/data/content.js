export const OFFICIAL_URLS = {
  nalsa: 'https://nalsa.gov.in/',
  mpslsa: 'https://madhyapradesh.nalsa.gov.in/',
  mpslsaDirectory: 'https://madhyapradesh.nalsa.gov.in/directory/',
  lsamsApply: 'https://scourtapp.nic.in/lsams/nologin/applicationFiling.action?requestLocale=null',
  helplineTel: 'tel:15100',
  helplineNumber: '15100',
};

export const content = {
  en: {
    metaTitle: 'NyayaPath — Legal support starts with knowing where to go.',
    skipToContent: 'Skip to main content',
    brand: {
      name: 'NyayaPath',
      sub: 'Legal Aid Navigation · MP',
    },
    noticeBar: {
      text: 'Independent legal-aid navigation portal for Madhya Pradesh — not an official government website.',
      helplinePrefix: 'NALSA Helpline:',
    },
    nav: {
      label: 'Primary navigation',
      home: 'Home',
      explore: 'Explore Legal Aid',
      districts: 'District Offices',
      knowledge: 'Legal Knowledge',
      about: 'About',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      langToggleLabel: 'Select language',
      langEn: 'English',
      langHi: 'हिन्दी',
    },
    hero: {
      eyebrow: 'Madhya Pradesh · Independent Citizen Guide',
      headline: 'Legal support starts with knowing where to go.',
      supporting:
        'Understand legal aid pathways, prepare documents and find the right district authority.',
      primaryCta: 'Explore Legal Aid',
      secondaryCta: 'Find Your District Office',
      privacyNote: 'No login required · General navigation information only',
      imageAlt:
        'An Indian legal-aid counselor speaking attentively with a citizen holding a paper folder at a wooden desk inside a sunlit public-service corridor.',
    },
    services: {
      eyebrow: 'Legal Aid Pathways',
      heading: 'Four clear starting points for your next step',
      subheading:
        'Select a topic to understand what information is helpful to review before approaching an official authority.',
      viewPathway: 'Open overview',
      items: [
        {
          id: 'eligibility',
          accent: 'navy',
          step: '01',
          title: 'Check Legal Aid Eligibility',
          description:
            'Understand how eligibility is determined by official authorities and what details to clarify when you enquire.',
          modalBadge: 'Pathway overview · General information only',
          modalHeading: 'Check Legal Aid Eligibility',
          modalIntro:
            'NyayaPath does not decide eligibility or store personal details. Final eligibility is always determined by the relevant Legal Services Authority.',
          modalPoints: [
            'Prepare basic context about the nature of your matter so you can describe it clearly.',
            'Ask the relevant Legal Services Authority which categories and criteria apply to your situation.',
            'Confirm any required supporting proof directly with the official office before submitting an application.',
          ],
          modalFootnote:
            'This guided checklist will be expanded with reviewed information in a future update. For confirmation now, contact your official Legal Services Authority or call 15100.',
        },
        {
          id: 'districts',
          accent: 'teal',
          step: '02',
          title: 'Find Your District Office',
          description:
            'Learn how district-level legal-services authorities fit into the pathway and how to verify official locations.',
          modalBadge: 'Pathway overview · General information only',
          modalHeading: 'Find Your District Office',
          modalIntro:
            'To avoid outdated or inaccurate listings, NyayaPath will only display verified official district office details once confirmed against official records.',
          modalPoints: [
            'Identify the district connected to your residence or matter when reaching out for guidance.',
            'Refer to the Madhya Pradesh State Legal Services Authority (MPSLSA) portal to confirm official District Legal Services Authorities.',
            'Verify office addresses, working days, and enquiry counters directly with the official authority before travelling.',
          ],
          modalFootnote:
            'Official district directory lookups are planned for a future release. Please verify current contact details on mpslsa.gov.in or through the NALSA helpline 15100.',
        },
        {
          id: 'documents',
          accent: 'saffron',
          step: '03',
          title: 'Prepare Your Documents',
          description:
            'Get a simple, calm orientation on organizing relevant papers before visiting an official help desk.',
          modalBadge: 'Pathway overview · General information only',
          modalHeading: 'Prepare Your Documents',
          modalIntro:
            'NyayaPath is privacy-first and does not ask you to upload, share, or store documents on this website.',
          modalPoints: [
            'Keep copies of any notices, letters, or reference numbers related to your issue in chronological order.',
            'Write down key dates, names of involved offices, and the questions you want to ask in plain language.',
            'Confirm with the concerned authority which original documents or copies they need you to bring.',
          ],
          modalFootnote:
            'Do not send sensitive personal records through unofficial channels. Always verify document requirements directly with the official Legal Services Authority.',
        },
        {
          id: 'official-help',
          accent: 'gov-blue',
          step: '04',
          title: 'Get Official Help',
          description:
            'Reach confirmed official legal-services bodies, including the NALSA helpline 15100 and state portals.',
          modalBadge: 'Official pathways · External authorities',
          modalHeading: 'Get Official Help',
          modalIntro:
            'For formal applications, legal representation, or case-specific guidance, connect directly with an authorized Legal Services Authority.',
          modalPoints: [
            'Contact the NALSA helpline (15100) for general direction to official legal-services channels.',
            'Visit the National Legal Services Authority (nalsa.gov.in) for official national resources and information.',
            'Visit the Madhya Pradesh State Legal Services Authority (mpslsa.gov.in) for state-level official resources.',
          ],
          modalFootnote:
            'NyayaPath is an independent navigation platform and cannot submit applications on your behalf or guarantee response times.',
        },
      ],
    },
    human: {
      eyebrow: 'Why Clarity Matters',
      heading: 'Knowing where to turn makes a difference.',
      paragraphs: [
        'For many people approaching legal support for the first time, the hardest part is simply not knowing which office to visit, what to carry, or what to ask. Unclear information can make an already stressful moment feel overwhelming.',
        'NyayaPath organizes everyday starting points in plain language — helping citizens in Madhya Pradesh move calmly from uncertainty toward the right official Legal Services Authority.',
      ],
      imageAlt:
        'A woman in a muted teal saree and a young man walking calmly up the sunlit sandstone steps of an Indian public institutional building framed by green neem branches.',
      imageCaption:
        'Clear, plain-language guidance helps citizens approach public institutions with greater confidence.',
      pillars: [
        {
          title: 'Plain language first',
          text: 'General pathways explained clearly, without confusing legal jargon.',
        },
        {
          title: 'Privacy-first by design',
          text: 'No login, no personal account, and no document uploads on this platform.',
        },
        {
          title: 'Grounded in official channels',
          text: 'Every pathway points back to authorized Legal Services Authorities for confirmation.',
        },
      ],
    },
    official: {
      eyebrow: 'Official Assistance',
      heading: 'Speak directly with an official legal-services authority.',
      description:
        'For confirmation of eligibility, official procedures, or direct legal-services assistance, please contact the relevant official Legal Services Authority. NyayaPath provides general orientation only and does not determine eligibility or availability.',
      helplineLabel: 'NALSA Helpline',
      helplineNote:
        'Verify service hours, language options, and assistance details directly with the relevant official authority.',
      callCta: 'Call 15100',
      copyCta: 'Copy number',
      copiedCta: 'Copied 15100',
      externalHeading: 'Verified official portals',
      externalNote: 'Opens official external website in a new tab',
      nalsaTitle: 'NALSA',
      nalsaSubtitle: 'National Legal Services Authority',
      mpslsaTitle: 'MPSLSA',
      mpslsaSubtitle: 'Madhya Pradesh State Legal Services Authority',
    },
    modal: {
      close: 'Close overview',
      callHelpline: 'Call 15100',
      visitMpslsa: 'Visit MPSLSA',
      visitNalsa: 'Visit NALSA',
    },
    footer: {
      aboutHeading: 'About NyayaPath',
      aboutText:
        'An independent, privacy-first legal-aid navigation portal helping people in Madhya Pradesh understand pathways and find official Legal Services Authorities.',
      aboutNote: 'No accounts · No document uploads · General information only',
      resourcesHeading: 'Official Resources',
      nalsaLabel: 'NALSA',
      nalsaSub: 'National Legal Services Authority',
      mpslsaLabel: 'Madhya Pradesh State Legal Services Authority',
      mpslsaSub: 'Official state portal (madhyapradesh.nalsa.gov.in)',
      helplineLabel: 'NALSA Helpline: 15100',
      navHeading: 'Navigation',
      disclaimerHeading: 'Disclaimer',
      disclaimerText:
        'NyayaPath is an independent legal-aid navigation platform, not a government authority or law firm. It provides general information only. Eligibility and legal assistance are determined by the relevant Legal Services Authority.',
      bottomLeft: 'NyayaPath · Independent legal-aid navigation platform',
      bottomRight: 'Madhya Pradesh, India',
    },
  },
  hi: {
    metaTitle: 'न्यायपथ (NyayaPath) — कानूनी सहायता की शुरुआत यह जानने से होती है कि कहाँ जाएँ।',
    skipToContent: 'मुख्य सामग्री पर जाएँ',
    brand: {
      name: 'न्यायपथ',
      sub: 'विधिक सहायता मार्गदर्शन · म.प्र.',
    },
    noticeBar: {
      text: 'मध्य प्रदेश के लिए स्वतंत्र विधिक सहायता मार्गदर्शन पोर्टल — यह आधिकारिक सरकारी वेबसाइट नहीं है।',
      helplinePrefix: 'NALSA हेल्पलाइन:',
    },
    nav: {
      label: 'मुख्य नेविगेशन',
      home: 'मुख्य पृष्ठ',
      explore: 'विधिक सहायता जानें',
      districts: 'जिला कार्यालय',
      knowledge: 'विधिक जानकारी',
      about: 'परिचय',
      openMenu: 'नेविगेशन मेनू खोलें',
      closeMenu: 'नेविगेशन मेनू बंद करें',
      langToggleLabel: 'भाषा चुनें',
      langEn: 'English',
      langHi: 'हिन्दी',
    },
    hero: {
      eyebrow: 'मध्य प्रदेश · स्वतंत्र नागरिक मार्गदर्शिका',
      headline: 'कानूनी सहायता की शुरुआत यह जानने से होती है कि कहाँ जाएँ।',
      supporting:
        'विधिक सहायता के मार्ग समझें, दस्तावेज़ तैयार करें और सही जिला प्राधिकरण तक पहुँचें।',
      primaryCta: 'विधिक सहायता जानें',
      secondaryCta: 'अपना जिला कार्यालय खोजें',
      privacyNote: 'लॉगिन आवश्यक नहीं · केवल सामान्य मार्गदर्शन जानकारी',
      imageAlt:
        'प्राकृतिक रोशनी वाले एक सार्वजनिक सहायता गलियारे में एक भारतीय विधिक सहायता सलाहकार, काग़ज़ों का फ़ोल्डर लिए एक नागरिक की बात ध्यान से सुन रही हैं।',
    },
    services: {
      eyebrow: 'विधिक सहायता मार्ग',
      heading: 'आपके अगले कदम के लिए चार स्पष्ट शुरुआत बिंदु',
      subheading:
        'किसी आधिकारिक प्राधिकरण से संपर्क करने से पहले किस जानकारी को देखना उपयोगी होगा, यह समझने के लिए कोई विषय चुनें।',
      viewPathway: 'विवरण देखें',
      items: [
        {
          id: 'eligibility',
          accent: 'navy',
          step: '01',
          title: 'विधिक सहायता पात्रता जानें',
          description:
            'समझें कि आधिकारिक प्राधिकरण पात्रता कैसे तय करते हैं और पूछते समय किन बातों को स्पष्ट रखना उपयोगी होता है।',
          modalBadge: 'मार्ग परिचय · केवल सामान्य जानकारी',
          modalHeading: 'विधिक सहायता पात्रता जानें',
          modalIntro:
            'न्यायपथ पात्रता तय नहीं करता और न ही कोई व्यक्तिगत जानकारी संग्रहीत करता है। अंतिम पात्रता सदैव संबंधित विधिक सेवा प्राधिकरण द्वारा निर्धारित की जाती है।',
          modalPoints: [
            'अपने विषय का संक्षिप्त विवरण तैयार रखें ताकि आप उसे स्पष्ट रूप से बता सकें।',
            'संबंधित विधिक सेवा प्राधिकरण से पूछें कि आपकी स्थिति में कौन-सी श्रेणियाँ और मानदंड लागू होते हैं।',
            'आवेदन जमा करने से पहले आवश्यक प्रमाण और दस्तावेज़ सीधे आधिकारिक कार्यालय से सत्यापित करें।',
          ],
          modalFootnote:
            'आगे के अपडेट में इस मार्गदर्शिका को और स्पष्ट किया जाएगा। पुष्टि के लिए कृपया संबंधित विधिक सेवा प्राधिकरण से संपर्क करें या 15100 पर कॉल करें।',
        },
        {
          id: 'districts',
          accent: 'teal',
          step: '02',
          title: 'अपना जिला कार्यालय खोजें',
          description:
            'जानें कि जिला स्तरीय विधिक सेवा प्राधिकरण कैसे जुड़े हैं और आधिकारिक स्थान की पुष्टि कैसे करें।',
          modalBadge: 'मार्ग परिचय · केवल सामान्य जानकारी',
          modalHeading: 'अपना जिला कार्यालय खोजें',
          modalIntro:
            'गलत या पुरानी जानकारी से बचने के लिए, न्यायपथ केवल आधिकारिक स्रोतों से सत्यापित जिला कार्यालय विवरण ही प्रदर्शित करेगा।',
          modalPoints: [
            'संपर्क करते समय अपने निवास या विषय से संबंधित जिले की पहचान करें।',
            'जिला विधिक सेवा प्राधिकरणों की पुष्टि के लिए मध्य प्रदेश राज्य विधिक सेवा प्राधिकरण (MPSLSA) के आधिकारिक पोर्टल को देखें।',
            'यात्रा करने से पहले कार्यालय का पता, कार्यदिवस और पूछताछ काउंटर की जानकारी सीधे आधिकारिक प्राधिकरण से जांच लें।',
          ],
          modalFootnote:
            'आधिकारिक जिला निर्देशिका आगामी संस्करण में जोड़ी जाएगी। कृपया वर्तमान विवरण mpslsa.gov.in या NALSA हेल्पलाइन 15100 के माध्यम से सत्यापित करें।',
        },
        {
          id: 'documents',
          accent: 'saffron',
          step: '03',
          title: 'अपने दस्तावेज़ तैयार करें',
          description:
            'आधिकारिक सहायता डेस्क पर जाने से पहले संबंधित कागज़ों को व्यवस्थित करने का सरल परिचय पाएँ।',
          modalBadge: 'मार्ग परिचय · केवल सामान्य जानकारी',
          modalHeading: 'अपने दस्तावेज़ तैयार करें',
          modalIntro:
            'न्यायपथ गोपनीयता को प्राथमिकता देता है और इस वेबसाइट पर कोई दस्तावेज़ अपलोड, साझा या संग्रहीत करने को नहीं कहता।',
          modalPoints: [
            'अपने विषय से संबंधित नोटिस, पत्र या संदर्भ संख्या की प्रतियाँ तिथि के क्रम में संभालकर रखें।',
            'मुख्य तिथियाँ, संबंधित कार्यालयों के नाम और जो प्रश्न आप पूछना चाहते हैं, उन्हें सरल भाषा में लिख लें।',
            'संबंधित प्राधिकरण से पुष्टि करें कि किन मूल दस्तावेज़ों या प्रतियों की आवश्यकता है।',
          ],
          modalFootnote:
            'संवेदनशील व्यक्तिगत दस्तावेज़ किसी अनौपचारिक माध्यम से न भेजें। दस्तावेज़ संबंधी आवश्यकताएँ सदैव सीधे आधिकारिक विधिक सेवा प्राधिकरण से सत्यापित करें।',
        },
        {
          id: 'official-help',
          accent: 'gov-blue',
          step: '04',
          title: 'आधिकारिक सहायता प्राप्त करें',
          description:
            'NALSA हेल्पलाइन 15100 और आधिकारिक राज्य पोर्टलों सहित अधिकृत विधिक सेवा संस्थानों से संपर्क करें।',
          modalBadge: 'आधिकारिक माध्यम · बाहरी प्राधिकरण',
          modalHeading: 'आधिकारिक सहायता प्राप्त करें',
          modalIntro:
            'औपचारिक आवेदन, विधिक प्रतिनिधित्व या मामले से संबंधित मार्गदर्शन के लिए सीधे अधिकृत विधिक सेवा प्राधिकरण से जुड़ें।',
          modalPoints: [
            'आधिकारिक विधिक सेवा माध्यमों की दिशा जानने के लिए NALSA हेल्पलाइन (15100) पर संपर्क करें।',
            'राष्ट्रीय स्तर के आधिकारिक संसाधनों के लिए राष्ट्रीय विधिक सेवा प्राधिकरण (nalsa.gov.in) पर जाएँ।',
            'राज्य स्तर के आधिकारिक संसाधनों के लिए मध्य प्रदेश राज्य विधिक सेवा प्राधिकरण (mpslsa.gov.in) पर जाएँ।',
          ],
          modalFootnote:
            'न्यायपथ एक स्वतंत्र मार्गदर्शन मंच है; यह आपकी ओर से आवेदन जमा नहीं करता और न ही प्रतिक्रिया समय की गारंटी देता है।',
        },
      ],
    },
    human: {
      eyebrow: 'स्पष्ट जानकारी क्यों ज़रूरी है',
      heading: 'सही दिशा की जानकारी होने से फर्क पड़ता है।',
      paragraphs: [
        'पहली बार कानूनी सहायता की तलाश करने वाले कई लोगों के लिए सबसे कठिन बात यही जानना होता है कि किस कार्यालय जाएँ, क्या साथ ले जाएँ और क्या पूछें। अस्पष्ट जानकारी पहले से तनावपूर्ण समय को और कठिन बना सकती है।',
        'न्यायपथ शुरुआती चरणों को सरल और स्पष्ट भाषा में प्रस्तुत करता है — ताकि मध्य प्रदेश के नागरिक भरोसे के साथ सही आधिकारिक विधिक सेवा प्राधिकरण की ओर कदम बढ़ा सकें।',
      ],
      imageAlt:
        'नीम की शाखाओं के पास धूप में चमकती बलुआ पत्थर की एक भारतीय सार्वजनिक इमारत की सीढ़ियों पर शांत भाव से चढ़ते हुए एक महिला और एक युवक।',
      imageCaption:
        'सरल और स्पष्ट मार्गदर्शन नागरिकों को आत्मविश्वास के साथ सार्वजनिक संस्थानों तक पहुँचने में मदद करता है।',
      pillars: [
        {
          title: 'सरल भाषा सर्वोपरि',
          text: 'कठिन कानूनी शब्दावली के बिना सामान्य मार्गों की स्पष्ट समझ।',
        },
        {
          title: 'गोपनीयता को प्राथमिकता',
          text: 'इस मंच पर कोई लॉगिन, व्यक्तिगत खाता या दस्तावेज़ अपलोड आवश्यक नहीं है।',
        },
        {
          title: 'आधिकारिक माध्यमों पर आधारित',
          text: 'हर मार्ग पुष्टि के लिए अधिकृत विधिक सेवा प्राधिकरणों की ओर निर्देशित करता है।',
        },
      ],
    },
    official: {
      eyebrow: 'आधिकारिक सहायता',
      heading: 'सीधे आधिकारिक विधिक सेवा प्राधिकरण से संपर्क करें।',
      description:
        'पात्रता की पुष्टि, आधिकारिक प्रक्रियाओं या प्रत्यक्ष विधिक सेवा सहायता के लिए कृपया संबंधित आधिकारिक विधिक सेवा प्राधिकरण से संपर्क करें। न्यायपथ केवल सामान्य जानकारी प्रदान करता है और पात्रता या उपलब्धता निर्धारित नहीं करता।',
      helplineLabel: 'NALSA हेल्पलाइन',
      helplineNote:
        'सेवा समय, भाषा विकल्प और सहायता विवरण की पुष्टि सीधे संबंधित आधिकारिक प्राधिकरण से करें।',
      callCta: '15100 पर कॉल करें',
      copyCta: 'नंबर कॉपी करें',
      copiedCta: '15100 कॉपी हो गया',
      externalHeading: 'सत्यापित आधिकारिक पोर्टल',
      externalNote: 'बाहरी आधिकारिक वेबसाइट नई टैब में खुलेगी',
      nalsaTitle: 'NALSA',
      nalsaSubtitle: 'राष्ट्रीय विधिक सेवा प्राधिकरण',
      mpslsaTitle: 'MPSLSA',
      mpslsaSubtitle: 'मध्य प्रदेश राज्य विधिक सेवा प्राधिकरण',
    },
    modal: {
      close: 'बंद करें',
      callHelpline: '15100 पर कॉल करें',
      visitMpslsa: 'MPSLSA देखें',
      visitNalsa: 'NALSA देखें',
    },
    footer: {
      aboutHeading: 'न्यायपथ के बारे में',
      aboutText:
        'मध्य प्रदेश के लोगों को विधिक सहायता के मार्ग समझने और आधिकारिक विधिक सेवा प्राधिकरणों तक पहुँचने में मदद करने वाला एक स्वतंत्र, गोपनीयता-केंद्रित पोर्टल।',
      aboutNote: 'कोई खाता नहीं · कोई दस्तावेज़ अपलोड नहीं · केवल सामान्य जानकारी',
      resourcesHeading: 'आधिकारिक संसाधन',
      nalsaLabel: 'NALSA',
      nalsaSub: 'राष्ट्रीय विधिक सेवा प्राधिकरण',
      mpslsaLabel: 'मध्य प्रदेश राज्य विधिक सेवा प्राधिकरण',
      mpslsaSub: 'आधिकारिक राज्य पोर्टल (madhyapradesh.nalsa.gov.in)',
      helplineLabel: 'NALSA हेल्पलाइन: 15100',
      navHeading: 'नेविगेशन',
      disclaimerHeading: 'अस्वीकरण',
      disclaimerText:
        'न्यायपथ (NyayaPath) एक स्वतंत्र विधिक सहायता मार्गदर्शन मंच है, यह कोई सरकारी प्राधिकरण या लॉ फ़र्म नहीं है। यह केवल सामान्य जानकारी प्रदान करता है। पात्रता और विधिक सहायता का निर्धारण संबंधित विधिक सेवा प्राधिकरण द्वारा किया जाता है।',
      bottomLeft: 'न्यायपथ · स्वतंत्र विधिक सहायता मार्गदर्शन मंच',
      bottomRight: 'मध्य प्रदेश, भारत',
    },
  },
};
