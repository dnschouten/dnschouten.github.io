// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-honoured-to-have-received-the-ecdp-travel-grant-to-present-my-latest-work-at-ecdp-2024",
          title: 'Honoured to have received the ECDP travel grant to present my latest work...',
          description: "",
          section: "News",},{id: "news-i-joined-the-rusu-lab-at-stanford-university-as-a-visiting-researcher-to-work-on-ai-for-treatment-response-prediction-in-breast-cancer",
          title: 'I joined the Rusu lab at Stanford University as a visiting researcher to...',
          description: "",
          section: "News",},{id: "news-i-presented-our-work-on-a-temporal-aware-deep-learning-method-for-non-invasive-her2-detection-during-the-experimental-design-ai-for-science-symposium-at-stanford",
          title: 'I presented our work on a temporal-aware deep learning method for non-invasive HER2...',
          description: "",
          section: "News",},{id: "news-our-latest-review-on-the-current-state-of-multimodal-ai-in-medicine-has-been-published-in-medical-image-analysis",
          title: 'Our latest review on the current state of multimodal AI in medicine has...',
          description: "",
          section: "News",},{id: "news-triple-miccai-update-happy-to-share-that-i-ve-been-invited-to-share-our-top-ranking-solutions-for-2-miccai-challenges-on-top-of-an-accepted-paper-on-breast-cancer-segmentation",
          title: 'Triple MICCAI update! Happy to share that I’ve been invited to share our...',
          description: "",
          section: "News",},{id: "news-beyond-excited-that-our-team-ranked-first-in-the-mama-mia-challenge-on-predicting-pathological-complete-response-in-breast-cancer-patients",
          title: 'Beyond excited that our team ranked first in the MAMA MIA challenge on...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%61%61%6E.%73%63%68%6F%75%74%65%6E@%72%61%64%62%6F%75%64%75%6D%63.%6E%6C", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/dnschouten", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/daan-schouten-0b7800b1", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=dfsORU0AAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
