export interface Img {
  src: string;
  width: number;
  height: number;
  alt: string;
}

// Display height in px per logo, tuned so wordmarks and square seals read at the same optical size.
export const clients: (Img & { h: number })[] = [
  { src: "/static/images/clients/logo-bangkit.svg", width: 200, height: 48, alt: "Bangkit", h: 26 },
  { src: "/static/images/clients/itts.webp", width: 300, height: 300, alt: "ITTS", h: 48 },
  { src: "/static/images/clients/ittp.webp", width: 1800, height: 1500, alt: "ITTP", h: 46 },
  { src: "/static/images/clients/ugm.webp", width: 100, height: 100, alt: "UGM", h: 46 },
  { src: "/static/images/clients/dinkes.webp", width: 100, height: 100, alt: "Dinkes DKI", h: 46 },
  { src: "/static/images/clients/indmira.svg", width: 151, height: 32, alt: "Indmira", h: 24 },
  { src: "/static/images/clients/uii.webp", width: 200, height: 200, alt: "UII", h: 46 },
  { src: "/static/images/clients/ithb.webp", width: 200, height: 103, alt: "ITHB", h: 36 },
  { src: "/static/images/clients/ui.webp", width: 100, height: 108, alt: "UI", h: 48 },
  { src: "/static/images/clients/itb.webp", width: 100, height: 100, alt: "ITB", h: 46 },
  { src: "/static/images/clients/ub.webp", width: 100, height: 100, alt: "UB", h: 46 },
  { src: "/static/images/clients/pnj.webp", width: 100, height: 102, alt: "PNJ", h: 46 },
];

// Descriptions per language live in src/i18n/<lang>/home.ts, keyed by logo.
export const algoNetworkUnits = [
  { name: "Orvix", href: "https://orvix.id/ai-gateway", logo: "orvix" },
  { name: "Omniflow", href: "https://omniflow.id/id", logo: "omniflow" },
  { name: "Revolta", href: "https://revolta.id/", logo: "revolta" },
  { name: "Bizzagi", href: "https://bizzagi.com/", logo: "bizzagi" },
  { name: "Megalogic", href: "https://megalogic.id/", logo: "megalogic" },
  { name: "Ironline", href: "https://ironline.id/id", logo: "ironline" },
] as const;

export const photo = (file: string, width: number, height: number, alt: string): Img => ({ src: `/static/images/achievement/${file}`, width, height, alt });

export interface Work {
  title: string;
  category: string;
  image: Img;
  href: string;
  external?: boolean;
}

const shot = (file: string, alt: string): Img => ({ src: `/static/images/portfolio/${file}`, width: 1920, height: 1080, alt });

// Old homepage order; items without a detail page keep their original outside link.
export const works: Work[] = [
  { title: "Door Lock System by Face Recognition", category: "Embedded System", image: shot("portfolio_2.webp", "Door Lock Arduino"), href: "/portfolio/door-lock-system-using-face-recognition" },
  { title: "Face Recognition Attendance System", category: "AI", image: shot("portfolio_1.webp", "Face recognition"), href: "/portfolio/face-recognition-attendance-system" },
  { title: "Custom Midi Controller Using Arduino", category: "Embedded System", image: shot("portfolio_3.webp", "Midi Controller"), href: "/portfolio/custom-midi-controller" },
  { title: "Plant Diseases Detection", category: "AI", image: shot("portfolio_terrafarms.webp", "Plant Diseases Detection"), href: "https://play.google.com/store/apps/details?id=com.terrafarms.terrafarms", external: true },
  { title: "IoT Kit Agriculture", category: "IoT", image: shot("portfolio_iot_terrafarms.webp", "Agriculture IoT Kit"), href: "https://terrafarms.id", external: true },
  { title: "Soil Detection", category: "AI", image: shot("portfolio_soil_detection.webp", "Soil Detection"), href: "https://play.google.com/store/apps/details?id=com.terrafarms.terrafarms", external: true },
  { title: "Water Meter Dashboard", category: "AI", image: shot("portfolio_water_meter.webp", "Water Meter OCR"), href: "/portfolio/water-meter-dashboard" },
  { title: "Computer Vision Class Final Project", category: "Bootcamp", image: shot("portfolio_cv_class.webp", "Computer Vision Class Final Project"), href: "/portfolio/computer-vision-class-final-project" },
  { title: "Monitoring Endapan Tambak Udang", category: "AI", image: shot("portfolio_endapan_tambak_udang.webp", "Monitoring Endapan Tambak Udang"), href: "/portfolio/monitoring-endapan-tambak-udang" },
  { title: "Orange Diseases Classification", category: "AI", image: shot("portfolio_orange_diseases.webp", "Orange diseases classification"), href: "/portfolio/orange-diseases-classification" },
  { title: "Landmark Detection", category: "AI", image: shot("portfolio_landmark_detection.webp", "Landmark Detection"), href: "/portfolio/landmark-detection" },
  { title: "Travens AI", category: "AI", image: shot("portfolio_travens_ai.webp", "Travens AI"), href: "/portfolio/travens-ai" },
];

export const technologies = [
  { name: "MQTT", href: "https://www.arduino.cc", logo: "/static/images/mqtt.png", width: 63, height: 61 },
  { name: "Arduino", href: "https://www.arduino.cc/", logo: "/static/images/technology/arduino.svg", width: 60, height: 60 },
  { name: "Raspberry Pi", href: "https://www.raspberrypi.org/", logo: "/static/images/raspi.jpeg", width: 80, height: 70 },
  { name: "ESP32", href: "http://esp32.net/", logo: "/static/images/esp32.jpg", width: 60, height: 60 },
  { name: "ESP8266", href: "https://www.espressif.com/en/products/socs/esp8266", logo: "/static/images/esp8266.png", width: 100, height: 40 },
  { name: "C++", href: "https://www.arduino.cc/", logo: "/static/images/technology/cplusplus.svg", width: 60, height: 60 },
  { name: "Node.js", href: "https://nodejs.org/en/", logo: "/static/images/technology/nodejs.svg", width: 60, height: 60 },
  { name: "React.js", href: "https://reactjs.org/", logo: "/static/images/react.png", width: 70, height: 60 },
  { name: "Flutter", href: "https://flutter.dev/", logo: "/static/images/technology/flutter.svg", width: 60, height: 60 },
  { name: "Laravel", href: "https://laravel.com/", logo: "/static/images/Laravel.svg", width: 60, height: 60 },
  { name: "Gin Gonic", href: "https://gin-gonic.com/", logo: "/static/images/technology/gin.webp", width: 60, height: 75 },
  { name: "MySQL", href: "https://www.mysql.com/", logo: "/static/images/technology/mysql.svg", width: 100, height: 100 },
  { name: "PostgreSQL", href: "https://www.postgresql.org/", logo: "/static/images/technology/postgresql.svg", width: 60, height: 60 },
  { name: "MongoDB", href: "https://www.mongodb.com/", logo: "/static/images/technology/mongodb.svg", width: 60, height: 60 },
  { name: "Solidity", href: "https://docs.soliditylang.org/en/v0.8.17/", logo: "/static/images/technology/solidity.svg", width: 60, height: 60 },
  { name: "Python", href: "https://www.python.org", logo: "/static/images/technology/python.svg", width: 60, height: 60 },
  { name: "OpenCV", href: "https://opencv.org/", logo: "/static/images/technology/opencv.svg", width: 60, height: 60 },
  { name: "Streamlit", href: "https://streamlit.io/", logo: "/static/images/streamlit.png", width: 100, height: 80 },
  { name: "Flask", href: "https://flask.palletsprojects.com/", logo: "/static/images/technology/flask.svg", width: 60, height: 60 },
  { name: "TensorFlow", href: "https://www.tensorflow.org", logo: "/static/images/tensorflow.png", width: 60, height: 60 },
  { name: "PyTorch", href: "https://pytorch.org/", logo: "/static/images/technology/pytorch.svg", width: 60, height: 60 },
  { name: "scikit-learn", href: "https://scikit-learn.org/", logo: "/static/images/technology/scikit-learn.svg", width: 60, height: 60 },
  { name: "Hugging Face", href: "https://huggingface.co/", logo: "/static/images/technology/huggingface.svg", width: 60, height: 60 },
  { name: "FastAPI", href: "https://fastapi.tiangolo.com/", logo: "/static/images/technology/fastapi.svg", width: 60, height: 60 },
  { name: "Google Cloud", href: "https://cloud.google.com/", logo: "/static/images/technology/google-cloud.svg", width: 50, height: 40 },
  { name: "AWS", href: "https://aws.amazon.com/", logo: "/static/images/technology/aws.svg", width: 60, height: 60 },
];

export const media: (Img & { h: number })[] = [
  { src: "/static/images/highlights/tjp.webp", width: 2560, height: 320, alt: "The Jakarta Post", h: 22 },
  { src: "/static/images/highlights/rri.webp", width: 100, height: 75, alt: "RRI", h: 44 },
  { src: "/static/images/highlights/times-indonesia.webp", width: 2275, height: 452, alt: "Time Indonesia", h: 30 },
  { src: "/static/images/highlights/kampus-republika.webp", width: 424, height: 156, alt: "Kampus Republika", h: 38 },
];

