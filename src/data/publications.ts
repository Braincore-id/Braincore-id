export interface Publication {
  year: number;
  type: string;
  title: string;
  titleLang?: "id";
  titleUrl: string;
  authors: string;
  venue: string;
  venueUrl: string | null;
  date: string;
  volumeIssue: string;
  links: { label: string; url: string }[];
}

// Moved from the old client-side renderer; the page lists them newest year first, keeping this order within a year.
const entries: Publication[] = [
    {
      year: 2024,
      type: "Jurnal Nasional",
      title: "Implementasi DeepFace untuk Analisis Ekspresi Wajah pada Debat Calon Wakil Presiden Republik Indonesia",
      titleLang: "id",
      titleUrl: "/static/publication/2024-deepface-analisis-ekspresi-wajah-debat.pdf",
      authors: "Eric Julianto, Safrizal Ardana Ardiyansa, Theophanie Scholastica Tanzil, Haidar Ahmad Fajri, Natasha Clarissa Maharani",
      venue: "Jurnal Sistem dan Teknologi Informasi (JSTI)",
      venueUrl: "https://journalversa.com/s/index.php/jsti/article/view/4181",
      date: "Agustus 2024",
      volumeIssue: "Vol. 6, No. 3",
      links: [
        { label: "PDF", url: "/static/publication/2024-deepface-analisis-ekspresi-wajah-debat.pdf" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:UeHWp8X0CEIC" }
      ]
    },
    {
      year: 2024,
      type: "Jurnal Nasional",
      title: "Network Attack Classification using Neural Network-Based Imputation Technique",
      titleUrl: "/static/publication/2024-network-attack-classification-nn-imputation.pdf",
      authors: "Safrizal Ardana Ardiyansa, Eric Julianto, Natasha Clarissa Maharani, Haidar Ahmad Fajri",
      venue: "The Indonesian Journal of Computer Science",
      venueUrl: "https://www.ijcs.net/ijcs/index.php/ijcs/article/view/4685",
      date: "Oktober 2024",
      volumeIssue: "Vol. 13, No. 5",
      links: [
        { label: "PDF", url: "/static/publication/2024-network-attack-classification-nn-imputation.pdf" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:IjCSPb-OGe4C" }
      ]
    },
    {
      year: 2025,
      type: "Jurnal Nasional",
      title: "An Explainable Deep Learning Approach for Brain Tumor Detection Using MobileNet and Grad-CAM Visualization",
      titleUrl: "/static/publication/2025-explainable-brain-tumor-mobilenet-gradcam.pdf",
      authors: "Amalan Fadil Gaib, Safrizal Ardana Ardiyansa, Anggito Karta Wijaya, Eric Julianto, I Gusti Ngurah Bagus Ferry Mahayudha, Ando Zamhariro Royan",
      venue: "CAUCHY: Jurnal Matematika Murni dan Aplikasi",
      venueUrl: "https://ejournal.uin-malang.ac.id/index.php/Math/article/view/35901",
      date: "September 2025",
      volumeIssue: "Vol. 10, No. 2",
      links: [
        { label: "PDF", url: "/static/publication/2025-explainable-brain-tumor-mobilenet-gradcam.pdf" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:YsMSGLbcyi4C" }
      ]
    },
    {
      year: 2026,
      type: "Conference (IEEE)",
      title: "Automatic Plate Number Recognition (APNR) using Deep Learning with YOLOv8 and TrOCR",
      titleUrl: "https://ieeexplore.ieee.org/document/11470508",
      authors: "Eric Julianto, Farhan Abdul Jabar Rosyidi, Vitri Tundjungsari",
      venue: "2026 ISIBER",
      venueUrl: "https://isiber.unsia.ac.id/",
      date: "Februari 2026",
      volumeIssue: "pp. 565–569",
      links: [
        { label: "IEEE Xplore", url: "https://ieeexplore.ieee.org/document/11470508" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:eQOLeE2rZwMC" }
      ]
    },
    {
      year: 2026,
      type: "Conference (IEEE)",
      title: "Adaptive Multi-Criteria Re-Ranking for Hybrid Semantic Information Retrieval in Metadata-Rich Collections",
      titleUrl: "https://ieeexplore.ieee.org/document/11470214",
      authors: "Eric Julianto, Raihan Evanza, Arinal Dzikrul Haqqy Amir, Muhammad Irfan Karim, Muhammad Thohir, Wahyu Purnama Magribi, Muhammad Fazly Qusyairy, Budi Tjahjono",
      venue: "2026 ISIBER",
      venueUrl: "https://isiber.unsia.ac.id/",
      date: "Februari 2026",
      volumeIssue: "pp. 950–955",
      links: [
        { label: "IEEE Xplore", url: "https://ieeexplore.ieee.org/document/11470214" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:WF5omc3nYNoC" }
      ]
    },
    {
      year: 2026,
      type: "Conference (IEEE)",
      title: "Robust Dominant Color Extraction Using Saliency-Weighted K-Means with Power-Law Modulation for Complex Backgrounds",
      titleUrl: "https://ieeexplore.ieee.org/document/11519632",
      authors: "Eric Julianto, Dian Alhusari, Safrizal Ardana Ardiyansa",
      venue: "2026 ICCRAIDS",
      venueUrl: "https://iccraids.org/",
      date: "April 2026",
      volumeIssue: "pp. 1–5",
      links: [
        { label: "IEEE Xplore", url: "https://ieeexplore.ieee.org/document/11519632" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:_FxGoFyzp5QC" }
      ]
    },
    {
      year: 2026,
      type: "Jurnal Nasional",
      title: "Optimizing Decentralization to Achieve a Balance Between Central and Regional Governments for Equitable Development",
      titleUrl: "https://jurnal.ut.ac.id/index.php/jiapi/article/view/12855",
      authors: "Fajar Ridwan Wijaya, Eric Julianto",
      venue: "JIAPI: Jurnal Ilmu Administrasi Dan Pemerintahan Indonesia",
      venueUrl: "https://jurnal.ut.ac.id/index.php/jiapi/article/view/12855",
      date: "Juni 2026",
      volumeIssue: "Vol. 7, No. 1",
      links: [
        { label: "PDF", url: "/static/publication/2026-optimizing-decentralization.pdf" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:roLk4NBRz8UC" }
      ]
    },
    {
      year: 2026,
      type: "Conference (IEEE)",
      title: "An Intelligent Recruitment System using Retrieval-Augmented Generation and Cross-Encoder Reranking for Automated Resume Screening",
      titleUrl: "https://ieeexplore.ieee.org/document/11666312",
      authors: "Eric Julianto, Dian Alhusari, Safrizal Ardana Ardiyansa, Muhammad Fazly Qusyairy, Giri Purnama, Imron Rizki Maulana, Ali Muhammad, Miri Ardiansyah, Amalan Fadil Gaib, Fauzan Ihza Fajar, Nurhikam",
      venue: "2026 IEEE INFINITYS",
      venueUrl: "https://ieeexplore.ieee.org/document/11666312",
      date: "2026",
      volumeIssue: "DOI: 10.1109/INFINITYS69204.2026.11666312",
      links: [
        { label: "IEEE Xplore", url: "https://ieeexplore.ieee.org/document/11666312" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:0EnyYjriUFMC" }
      ]
    },
    {
      year: 2026,
      type: "Jurnal Nasional",
      title: "Comparative Evaluation Of Sparse, Dense, And Hybrid Retrieval Models On Indonesian Wikipedia",
      titleUrl: "https://jutif.if.unsoed.ac.id/index.php/jurnal/article/view/5776",
      authors: "Tino Saputra, Eric Julianto, Ari Widjonarko, Budi Tjahjono",
      venue: "Jurnal Teknik Informatika (JUTIF)",
      venueUrl: "https://jutif.if.unsoed.ac.id/index.php/jurnal/article/view/5776",
      date: "Juni 2026",
      volumeIssue: "Vol. 7, No. 3, pp. 2920–2934",
      links: [
        { label: "PDF", url: "https://jutif.if.unsoed.ac.id/index.php/jurnal/article/view/5776/1302" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:LkGwnXOMwfcC" }
      ]
    },
    {
      year: 2026,
      type: "Conference (IEEE)",
      title: "GA-Driven Recurrent Modeling for Indonesian Banking Stocks Forecasting: LSTM and Bi-LSTM with Explainable AI and Statistical Validation",
      titleUrl: "https://ieeexplore.ieee.org/document/11621262",
      authors: "Eric Julianto, Safrizal Ardana Ardiyansa, Dian Alhusari",
      venue: "2026 SIML",
      venueUrl: "https://ieeexplore.ieee.org/document/11621262",
      date: "2026",
      volumeIssue: "DOI: 10.1109/SIML69834.2026.11621262",
      links: [
        { label: "IEEE Xplore", url: "https://ieeexplore.ieee.org/document/11621262" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:hqOjcs7Dif8C" }
      ]
    },
    {
      year: 2026,
      type: "Conference (IEEE)",
      title: "Foundational Text-to-SQL Pipeline: Modular Design and Inference Benchmarking",
      titleUrl: "https://ieeexplore.ieee.org/document/11621422",
      authors: "Eric Julianto, Dian Alhusari, Safrizal Ardana Ardiyansa, Vitri Tundjungsari, Tino Saputra",
      venue: "2026 SIML",
      venueUrl: "https://ieeexplore.ieee.org/document/11621422",
      date: "2026",
      volumeIssue: "DOI: 10.1109/SIML69834.2026.11621422",
      links: [
        { label: "IEEE Xplore", url: "https://ieeexplore.ieee.org/document/11621422" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:UebtZRa9Y70C" }
      ]
    },
    {
      year: 2026,
      type: "Jurnal Nasional",
      title: "Enhancing Malaria Diagnosis for Sustainable Development Goal 3: A Comparative Study of Image Denoising Techniques",
      titleUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:ufrVoPGSRksC",
      authors: "Wahyu Purnama Magribi, Haikal Akbar, Muhammad Fazly Qusyairy, Tino Saputra, Eric Julianto, Daffa Ryansyah",
      venue: "Jurnal Penelitian Pendidikan IPA",
      venueUrl: null,
      date: "April 2026",
      volumeIssue: "Vol. 12, No. 4, pp. 730–745",
      links: [
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:ufrVoPGSRksC" }
      ]
    },
    {
      year: 2026,
      type: "Conference (IEEE)",
      title: "A Hybrid CNN-Random Forest Architecture for Automated Pneumonia Classification from Chest X-Ray Radiographs",
      titleUrl: "https://ieeexplore.ieee.org/document/11709713",
      authors: "Dian Alhusari, Eric Julianto, Safrizal Ardana Ardiyansa",
      venue: "2026 International Conference on Smart Science and Technology (IncoSST)",
      venueUrl: "https://ieeexplore.ieee.org/document/11709713",
      date: "2026",
      volumeIssue: "DOI: 10.1109/IncoSST69426.2026.11709713",
      links: [
        { label: "IEEE Xplore", url: "https://ieeexplore.ieee.org/document/11709713" }
      ]
    },
    {
      year: 2025,
      type: "Jurnal Nasional",
      title: "Segmentasi Citra Daun Tomat Berpenyakit dengan Metode K-Means Clustering pada Ruang Warna HSV",
      titleLang: "id",
      titleUrl: "/static/publication/2025-kmeans-segmentasi-daun-tomat-hsv.pdf",
      authors: "Haidar Ahmad Fajri, Safrizal Ardana Ardiyansa, Eric Julianto",
      venue: "The Indonesian Journal of Computer Science",
      venueUrl: "https://www.ijcs.net/ijcs/index.php/ijcs/article/view/4685",
      date: "April 2025",
      volumeIssue: "Vol. 14, No. 2",
      links: [
        { label: "PDF", url: "/static/publication/2025-kmeans-segmentasi-daun-tomat-hsv.pdf" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:Y0pCki6q_DkC" }
      ]
    },
    {
      year: 2025,
      type: "Jurnal Nasional",
      title: "Improving Support Vector Machine Performance with Binary Gaussian Improved Whale Optimization Algorithm: A Case Study on Diabetes Data",
      titleUrl: "https://ojs3.unpatti.ac.id/index.php/barekeng/article/view/17391",
      authors: "Haidar Ahmad Fajri, Safrizal Ardana Ardiyansa, Syaiful Anam, Natasha Clarissa Maharani, Eric Julianto",
      venue: "BAREKENG: Jurnal Ilmu Matematika dan Terapan",
      venueUrl: "https://ojs3.unpatti.ac.id/index.php/barekeng/article/view/17391",
      date: "September 2025",
      volumeIssue: "Vol. 19, No. 4",
      links: [
        { label: "PDF", url: "/static/publication/2025-bgiwoa-svm-diabetes-barekeng.pdf" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:W7OEmFMy1HYC" }
      ]
    },
    {
      year: 2024,
      type: "Jurnal Nasional",
      title: "Optimizing Heart Attack Diagnosis using Random Forest with Bat Algorithm and Greedy Crossover Technique",
      titleUrl: "https://ojs3.unpatti.ac.id/index.php/barekeng/article/view/11531",
      authors: "Safrizal Ardana Ardiyansa, Natasha Clarissa Maharani, Syaiful Anam, Eric Julianto",
      venue: "BAREKENG: Jurnal Ilmu Matematika dan Terapan",
      venueUrl: "https://ojs3.unpatti.ac.id/index.php/barekeng/article/view/11531",
      date: "Mei 2024",
      volumeIssue: "Vol. 18, No. 2",
      links: [
        { label: "PDF", url: "/static/publication/2024-heart-attack-rf-bat-greedy.pdf" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:2osOgNQ5qMEC" }
      ]
    },
    {
      year: 2024,
      type: "Jurnal Nasional",
      title: "Implementasi Speech Recognition Whisper pada Debat Calon Wakil Presiden Republik Indonesia",
      titleLang: "id",
      titleUrl: "https://www.researchgate.net/publication/383158344_Implementasi_Speech_Recognition_Whisper_pada_Debat_Calon_Wakil_Presiden_Republik_Indonesia",
      authors: "Roissyah Fernanda Khoiroh, Eric Julianto, Safrizal Ardana Ardiyansa, Haidar Ahmad Fajri, Aryaguna Abi Rafdi Yasa, Brian Sangapta",
      venue: "Explore",
      venueUrl: null,
      date: "Juli 2024",
      volumeIssue: "Vol. 14, No. 2",
      links: [
        { label: "PDF", url: "/static/publication/2024-speech-recognition-whisper-debat.pdf" },
        { label: "ResearchGate", url: "https://www.researchgate.net/publication/383158344_Implementasi_Speech_Recognition_Whisper_pada_Debat_Calon_Wakil_Presiden_Republik_Indonesia" },
        { label: "Google Scholar", url: "https://scholar.google.com/citations?view_op=view_citation&hl=id&user=HqgguLkAAAAJ&citation_for_view=HqgguLkAAAAJ:qjMakFHDy7sC" }
      ]
    }
  ];

export const publications = [...entries].sort((a, b) => b.year - a.year);
