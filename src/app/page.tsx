"use client";

import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, Music, Users, Heart, Leaf, Calculator, Dumbbell, Eye, ArrowRight, RotateCcw, Award } from 'lucide-react';

const SkillSparks = () => {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [currentCategory, setCurrentCategory] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Record<number, number>>>({});
  const [showTransition, setShowTransition] = useState(false);
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const [completedCategories, setCompletedCategories] = useState<string[]>([]);
  const [userName, setUserName] = useState('');

  const categories = [
    {
      id: 'linguistic',
      name: 'Verbal-Linguistik',
      icon: Brain,
      color: '#FF6B9D',
      description: 'Kemampuan berbahasa dan komunikasi'
    },
    {
      id: 'logical',
      name: 'Logika-Matematika',
      icon: Calculator,
      color: '#4ECDC4',
      description: 'Kemampuan berpikir logis dan matematis'
    },
    {
      id: 'spatial',
      name: 'Visual-Spasial',
      icon: Eye,
      color: '#FFD93D',
      description: 'Kemampuan visual dan orientasi ruang'
    },
    {
      id: 'kinesthetic',
      name: 'Kinestetik',
      icon: Dumbbell,
      color: '#95E1D3',
      description: 'Kemampuan fisik dan koordinasi tubuh'
    },
    {
      id: 'musical',
      name: 'Musikal',
      icon: Music,
      color: '#A8E6CF',
      description: 'Kepekaan terhadap suara dan musik'
    },
    {
      id: 'interpersonal',
      name: 'Interpersonal',
      icon: Users,
      color: '#FFB6B9',
      description: 'Kemampuan berinteraksi dengan orang lain'
    },
    {
      id: 'intrapersonal',
      name: 'Intrapersonal',
      icon: Heart,
      color: '#C7CEEA',
      description: 'Pemahaman diri dan refleksi'
    },
    {
      id: 'naturalist',
      name: 'Naturalis',
      icon: Leaf,
      color: '#B5EAD7',
      description: 'Kepekaan terhadap alam dan lingkungan'
    }
  ];

  const questions: Record<string, string[]> = {
    linguistic: [
      "Saya sangat menikmati membaca dan memiliki banyak buku",
      "Saya pandai menjelaskan ide-ide yang kompleks melalui kata-kata",
      "Saya memiliki kosakata yang luas",
      "Saya senang bermain dengan kata-kata, seperti dalam teka-teki silang atau permainan kata",
      "Saya belajar lebih baik melalui mendengarkan ceramah atau membaca teks",
      "Saya menikmati debat dan mempertahankan pendapat saya",
      "Saya cenderung mengingat nama, tempat, dan hal-hal sepele",
      "Saya sensitif terhadap irama, bunyi, dan fungsi bahasa",
      "Saya suka bercerita atau melucu di depan orang lain",
      "Saya pandai menulis surat, laporan atau cerita"
    ],
    logical: [
      "Saya pandai mencari pola, urutan dan hubungan sebab akibat",
      "Saya senang memecahkan masalah logika, teka-teki",
      "Saya merasa nyaman dengan angka dan konsep abstrak",
      "Saya sering mengajukan pertanyaan 'mengapa' dan ingin tahu cara kerja sesuatu",
      "Saya berpikir secara konseptual dan berusaha memahami prinsip dasar",
      "Saya dapat dengan mudah melakukan perhitungan mental",
      "Saya menikmati eksperimen",
      "Saya menyusun ide-ide saya secara sistematis dan terorganisir",
      "Saya bisa menyusun argumen yang logis dan kuat",
      "Saya tertarik pada strategi dan permainan yang membutuhkan pemikiran kritis"
    ],
    spatial: [
      "Saya dapat membayangkan objek dari sudut pandang yang berbeda dalam pikiran saya",
      "Saya pandai membaca peta, diagram, dan grafik",
      "Saya memiliki indra arah yang baik dan jarang tersesat",
      "Saya menikmati kegiatan seni seperti melukis, menggambar, atau fotografi",
      "Saya belajar paling baik menggunakan visual (gambar, video, peta pikiran)",
      "Saya menyukai warna dan desain, serta peduli dengan estetika lingkungan saya",
      "Saya mampu merakit benda atau mengikuti instruksi perakitan dengan mudah",
      "Saya memperhatikan detail visual di sekitar saya",
      "Saya cenderung bermimpi dengan jelas dan imajinatif",
      "Saya senang membuat model, patung, atau kerajinan tangan"
    ],
    kinesthetic: [
      "Saya belajar paling baik ketika banyak bergerak atau melakukan sesuatu",
      "Saya memiliki koordinasi mata & tangan dengan keseimbangan yang baik",
      "Saya menikmati olahraga, menari, atau aktivitas fisik lainnya",
      "Saya terampil menggunakan tangan untuk membuat atau memperbaiki sesuatu",
      "Saya menggunakan gerak tubuh dan ekspresi wajah saat berkomunikasi",
      "Saya perlu sering istirahat dan bergerak setelah duduk lama",
      "Saya bisa meniru gerakan atau tarian setelah melihatnya",
      "Saya memiliki kepekaan sentuhan yang baik dan menikmati tekstur",
      "Saya tertarik pada pekerjaan yang melibatkan penggunaan tubuh (misalnya, acting, operasi, kerajinan)",
      "Saya lebih suka demonstrasi praktis daripada instruksi lisan"
    ],
    musical: [
      "Saya dapat dengan mudah mengingat melodi atau lagu yang saya dengar",
      "Saya peka terhadap suara, termasuk yang diabaikan orang lain",
      "Saya menikmati menyanyi, bermain alat musik, atau membuat musik",
      "Saya sering bersenandung atau mengetuk-ngetuk mengikuti irama",
      "Saya dapat membedakan nada, ritme, dan harmoni dalam musik",
      "Musik sangat memengaruhi suasana hati dan emosi saya",
      "Saya menggunakan musik untuk belajar, bersantai, atau berkonsentrasi",
      "Saya pandai mendengarkan dan mereproduksi pola ritmis",
      "Saya memiliki pemahaman yang baik tentang struktur musik",
      "Saya suka menghadiri konser atau pertunjukan musik"
    ],
    interpersonal: [
      "Orang sering datang kepada saya untuk meminta saran atau curhat",
      "Saya mudah berteman dan memiliki jaringan sosial yang luas",
      "Saya pandai memediasi konflik antar individu",
      "Saya peka terhadap perasaan, suasana hati, dan niat orang lain",
      "Saya menikmati dan unggul dalam pekerjaan kelompok atau tim",
      "Saya dapat memimpin dan memotivasi sekelompok orang",
      "Saya dapat melihat sesuatu dari sudut pandang orang lain",
      "Saya memahami berbagai peran sosial dan aturan interaksi",
      "Saya adalah pendengar yang baik",
      "Saya menikmati mengajar, berbagi, atau melatih orang lain"
    ],
    intrapersonal: [
      "Saya memiliki kesadaran diri yang kuat tentang kekuatan dan kelemahan saya",
      "Saya suka merenung dan menganalisis pikiran dan perasaan saya",
      "Saya memiliki tujuan hidup yang jelas dan bekerja untuk mencapainya",
      "Saya mampu mengendalikan emosi dan perilaku saya",
      "Saya menikmati bekerja sendirian dan mandiri",
      "Saya menghabiskan waktu untuk perencanaan dan penetapan sasaran",
      "Saya sangat intuitif mengenai motivasi diri saya sendiri",
      "Saya dapat belajar dari kesalahan dan pengalaman masa lalu",
      "Saya memiliki filosofi hidup atau pandangan dunia yang terdefinisi dengan baik",
      "Saya sering menulis jurnal atau catatan pribadi"
    ],
    naturalist: [
      "Saya sangat menikmati kegiatan di luar ruangan (mendaki, berkemah, menjelajah)",
      "Saya tertarik untuk mengklasifikasikan, mengidentifikasi, dan memberi nama spesies (tanaman, hewan)",
      "Saya peka terhadap perubahan cuaca dan lingkungan",
      "Saya peduli dengan isu-isu lingkungan dan konservasi alam",
      "Saya senang berkebun atau merawat hewan peliharaan",
      "Saya dapat dengan mudah mengenali formasi awan, jenis batu, atau pola alam lainnya",
      "Saya memiliki kepekaan terhadap pola atau desain di alam",
      "Saya menggunakan indra saya untuk mengamati detail di lingkungan alam",
      "Saya senang mempelajari geologi, biologi, atau ekologi",
      "Saya merasa tenang dan seimbang ketika dikelilingi oleh alam"
    ]
  };

  const careerRecommendations: Record<string, string[]> = {
    linguistic: ["Editor", "Wartawan", "Jurnalis", "Pembicara Publik", "Guru", "Penyiar Radio", "Penulis"],
    logical: ["Akuntan", "Komputer Analisis", "Programmer", "Ahli Ekonomi", "Apoteker", "Fisikawan", "Matematikawan", "Insinyur", "Analisis Jaringan"],
    spatial: ["Artis", "Pelukis", "Perancang Grafis", "Desain Interior", "Arsitek", "Fotografer", "Pematung", "Penata Kota"],
    kinesthetic: ["Atlet", "Penari", "Mekanik Mesin", "Instruktur Kesehatan", "Aktor", "Pemadam Kebakaran"],
    musical: ["Audiolog", "Ketua Paduan Suara", "Penyanyi", "Penerbit Musik", "Guru Musik", "Penulis Lagu", "Editor Suara", "Pembuat Alat Musik"],
    interpersonal: ["Diplomat", "Leadership", "Manager", "Politikus", "Pekerja Sosial", "Resepsionis", "Konselor", "Pelatih", "Pengasuh Anak"],
    intrapersonal: ["Psikolog", "Filsuf", "Konselor", "Konsultan Karir", "Kriminolog", "Terapis", "Asisten Perencana"],
    naturalist: ["Ahli Astronomi", "Ahli Botani", "Pekebun", "Pelatih Hewan", "Penjaga Kebun Binatang", "Ahli Geologi", "Ahli Kelautan", "Dokter Hewan", "Ahli Meteorologi"]
  };

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const handleAnswer = (value: number) => {
    const categoryId = categories[currentCategory].id;
    const questionIndex = currentQuestion;

    setAnswers(prev => ({
      ...prev,
      [categoryId]: {
        ...prev[categoryId],
        [questionIndex]: value
      }
    }));
  };

  const handleNext = () => {
    if (currentQuestion < 9) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCompletedCategories(prev => [...prev, categories[currentCategory].id]);
      setShowLevelComplete(true);
    }
  };

  const handleNextLevel = async () => {
    if (currentCategory < categories.length - 1) {
      setShowLevelComplete(false);
      setShowTransition(true);

      await delay(3000);
      setCurrentCategory(currentCategory + 1);
      setCurrentQuestion(0);
      setShowTransition(false);
    } else {
      setShowLevelComplete(false);
      setShowTransition(true);

      // await delay(2000);
      setCurrentScreen('results');
      setShowTransition(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScores = (): Record<string, number> => {
    const scores: Record<string, number> = {};
    categories.forEach(category => {
      const categoryAnswers = answers[category.id] || {};
      const total = Object.values(categoryAnswers).reduce((sum: number, val: number) => sum + val, 0);
      scores[category.id] = (total / 50) * 100;
    });
    return scores;
  };

  const getTopCategories = () => {
    const scores = calculateScores();
    return Object.entries(scores)
      .sort(([, a], [, b]) => (b as number) - (a as number))
      .slice(0, 3)
      .map(([id]) => categories.find(cat => cat.id === id))
      .filter((cat): cat is typeof categories[0] => cat !== undefined);
  };

  const SplashScreen = () => {
    useEffect(() => {
      const timer = setTimeout(() => {
        setCurrentScreen('intro');
      }, 4000);
      return () => clearTimeout(timer);
    }, []);

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-600 to-pink-600 flex items-center justify-center relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
                opacity: Math.random() * 0.8 + 0.2
              }}
            ></div>
          ))}
        </div>

        {/* Main Logo and Title */}
        <div className="text-center relative z-10">
          {/* Logo Animation */}
          <div className="mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-3xl opacity-50 animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 p-8 rounded-full inline-block shadow-2xl animate-bounce" style={{ animationDuration: '2s' }}>
              <Sparkles className="w-20 h-20 text-white animate-spin" style={{ animationDuration: '3s' }} />
            </div>
            {/* Orbiting Icons */}
            <div className="absolute inset-0 animate-spin" style={{ animationDuration: '8s' }}>
              <Brain className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-6 h-6 text-pink-300" />
              <Calculator className="absolute top-1/2 -right-4 transform -translate-y-1/2 w-6 h-6 text-blue-300" />
              <Music className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-6 h-6 text-green-300" />
              <Users className="absolute top-1/2 -left-4 transform -translate-y-1/2 w-6 h-6 text-purple-300" />
            </div>
          </div>

          {/* Title Animation */}
          {/* <div className="space-y-4">
            <h1 className="text-6xl sm:text-7xl font-black bg-gradient-to-r from-white via-yellow-200 to-pink-200 bg-clip-text text-transparent animate-pulse">
              SKILL
            </h1>
            <h1 className="text-6xl sm:text-7xl font-black bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 bg-clip-text text-transparent animate-pulse" style={{ animationDelay: '0.5s' }}>
              SPARKS
            </h1>
          </div> */}

          {/* Subtitle */}
          {/* <p className="text-white/80 text-lg sm:text-xl mt-6 animate-fade-in" style={{ animationDelay: '1s' }}>
            Temukan Potensi Tersembunyi Anda
          </p> */}

          {/* Loading Animation */}
          {/* <div className="mt-8 flex justify-center">
            <div className="flex space-x-2">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-3 h-3 bg-white rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                ></div>
              ))}
            </div>
          </div> */}
        </div>

        {/* Skip Button */}
        <button
          onClick={() => setCurrentScreen('intro')}
          className="absolute bottom-8 right-8 text-white/60 hover:text-white text-sm transition-colors"
        >
          Skip →
        </button>
      </div>
    );
  };

  const IntroScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-600 to-pink-600 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0">
        {/* Floating Sparkles */}
        {[...Array(30)].map((_, i) => (
          <div
            key={`sparkle-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
              opacity: Math.random() * 0.6 + 0.2
            }}
          ></div>
        ))}

        {/* Larger Floating Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '4s' }}></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '5s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-gradient-to-r from-pink-400 to-red-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '3.5s' }}></div>
        <div className="absolute bottom-40 right-1/3 w-18 h-18 bg-gradient-to-r from-green-400 to-teal-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '4.5s' }}></div>
      </div>

      {/* Main Content Card */}
      <div className="max-w-lg w-full bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 transform hover:scale-105 transition-all duration-500 relative z-10 border border-white/20">
        {/* Enhanced Logo Section */}
        <div className="flex justify-center mb-6 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
          <div className="relative bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 p-4 rounded-full animate-pulse shadow-2xl">
            <Sparkles className="w-12 h-12 text-white animate-spin" style={{ animationDuration: '4s' }} />
          </div>
          {/* Orbiting Mini Icons */}
          <div className="absolute inset-0 animate-spin" style={{ animationDuration: '10s' }}>
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
            <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 w-4 h-4 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 -left-2 transform -translate-y-1/2 w-4 h-4 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '1.5s' }}></div>
          </div>
        </div>

        {/* Enhanced Title */}
        <div className="text-center mb-6">
          <h1 className="text-3xl sm:text-4xl font-black mb-2 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent animate-pulse">
            Skill Sparks
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full animate-pulse"></div>
        </div>

        {/* Enhanced Description */}
        <div className="mb-6 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl opacity-50"></div>
          <p className="relative text-gray-700 text-sm sm:text-base leading-relaxed text-center p-4">
            Skill Sparks merupakan asesmen karir inovatif dan relevan dengan kebutuhan siswa. 
            Memakai pendekatan
            <span className="font-semibold text-purple-600"> gamefikasi </span>
            dan teori
            <span className="font-semibold text-pink-600"> multiple intelligence</span>, 
            Skill Spark memfasilitasi pemahaman diri dan pengalaman eksplorasi karir yang menyenangkan.
          </p>
        </div>

        {/* Enhanced Category Preview */}
        <div className="mb-6">
          <h3 className="text-center text-sm font-semibold text-gray-600 mb-3">8 Aspek Kecerdasan</h3>
          <div className="grid grid-cols-4 gap-3">
            {categories.slice(0, 8).map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.id}
                  className="flex flex-col items-center p-3 bg-gradient-to-br from-white to-gray-50 rounded-xl transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl border border-gray-100"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="p-2 rounded-lg mb-2" style={{ backgroundColor: `${cat.color}20` }}>
                    <Icon className="w-5 h-5 animate-pulse" style={{ color: cat.color, animationDelay: `${idx * 0.2}s` }} />
                  </div>
                  <span className="text-[9px] text-center font-medium text-gray-700 leading-tight">{cat.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Enhanced Start Button */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-lg opacity-30 animate-pulse"></div>
          <button
            onClick={() => setCurrentScreen('name')}
            className="relative w-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white py-4 px-8 rounded-full text-lg font-bold hover:from-purple-700 hover:via-pink-700 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center justify-center gap-3 animate-pulse"
          >
            <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '2s' }} />
            Mulai Petualangan
            <ArrowRight className="w-5 h-5 animate-bounce" style={{ animationDelay: '0.5s' }} />
          </button>
        </div>

        {/* Subtitle */}
        <p className="text-center text-xs text-gray-500 mt-4 animate-pulse" style={{ animationDelay: '1s' }}>
          ✨ Perjalanan menuju pemahaman diri yang lebih dalam ✨
        </p>
      </div>
    </div>
  );

  const NameInputScreen = () => {
    const [inputName, setInputName] = useState('');

    const handleSubmit = () => {
      if (inputName.trim()) {
        setUserName(inputName.trim());
        setCurrentScreen('quiz');
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-600 to-pink-600 flex items-center justify-center p-4 overflow-hidden relative">
        {/* Animated Background */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={`name-sparkle-${i}`}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                opacity: Math.random() * 0.6 + 0.2
              }}
            ></div>
          ))}
        </div>

        {/* Main Content Card */}
        <div className="max-w-md w-full bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 transform hover:scale-105 transition-all duration-500 relative z-10 border border-white/20">
          {/* Logo Section */}
          <div className="flex justify-center mb-6 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 p-4 rounded-full animate-pulse shadow-2xl">
              <Sparkles className="w-12 h-12 text-white animate-spin" style={{ animationDuration: '4s' }} />
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-6">
            <h1 className="text-3xl sm:text-4xl font-black mb-2 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent animate-pulse">
              Selamat Datang!
            </h1>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full animate-pulse"></div>
          </div>

          {/* Description */}
          <div className="mb-6 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl opacity-50"></div>
            <p className="relative text-gray-700 text-sm sm:text-base leading-relaxed text-center p-4">
              Masukkan nama Anda untuk memulai perjalanan menuju pemahaman diri yang lebih dalam
            </p>
          </div>

          {/* Name Input */}
          <div className="mb-6">
            <input
              type="text"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Masukkan nama Anda..."
              className="w-full px-4 py-4 rounded-2xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none text-gray-700 font-medium text-center bg-white/80 backdrop-blur-sm transition-all duration-300 shadow-lg"
              autoFocus
            />
          </div>

          {/* Start Button */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-lg opacity-30 animate-pulse"></div>
            <button
              onClick={handleSubmit}
              disabled={!inputName.trim()}
              className={`relative w-full py-4 px-8 rounded-full text-lg font-bold transform transition-all duration-300 shadow-2xl flex items-center justify-center gap-3 ${
                inputName.trim()
                  ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white hover:from-purple-700 hover:via-pink-700 hover:to-orange-600 hover:scale-105 animate-pulse'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '2s' }} />
              Mulai Asesmen
              <ArrowRight className="w-5 h-5 animate-bounce" style={{ animationDelay: '0.5s' }} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const QuizScreen = () => {
    const category = categories[currentCategory];
    const Icon = category.icon;
    const progress = ((currentCategory * 10 + currentQuestion) / 80) * 100;

    if (showLevelComplete) {
      const categoryScore = answers[category.id] ?
        (Object.values(answers[category.id]).reduce((sum, val) => sum + val, 0) / 50) * 100 : 0;
      const isLastLevel = currentCategory === categories.length - 1;

      return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-700 to-pink-600 flex items-center justify-center p-4 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-400 rounded-full opacity-30 animate-ping"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400 rounded-full opacity-20 animate-ping" style={{ animationDelay: '0.5s' }}></div>

            <div className="absolute inset-0 pointer-events-none">
              {[...Array(30)].map((_, i) => (
                <div
                  key={`confetti-${i}`}
                  className="absolute animate-bounce"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${2 + Math.random() * 2}s`,
                    fontSize: `${12 + Math.random() * 8}px`
                  }}
                >
                  {['🎉', '🎊', '⭐', '✨', '🌟', '💫'][Math.floor(Math.random() * 6)]}
                </div>
              ))}
            </div>

            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
              {[...Array(15)].map((_, i) => (
                <div
                  key={`sparkle-${i}`}
                  className="absolute w-2 h-2 bg-white rounded-full animate-pulse"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${1 + Math.random() * 2}s`
                  }}
                ></div>
              ))}
            </div>
          </div>

          <div className="relative z-10 text-center max-w-lg w-full">
            <div className="absolute -top-10 -left-10 -right-10 -bottom-10 pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <div
                  key={`burst-${i}`}
                  className="absolute w-4 h-4 bg-yellow-400 rounded-full animate-ping"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                    animationDelay: `${i * 0.2}s`,
                    animationDuration: '1.5s'
                  }}
                ></div>
              ))}
            </div>

            {/* Enhanced Level Complete Card */}
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 transform hover:scale-105 transition-all duration-500 relative border border-white/20 overflow-hidden">
              {/* Card Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent animate-pulse"></div>
              <div className="absolute top-4 right-4 text-3xl animate-bounce" style={{ animationDelay: '0.5s' }}>🎊</div>
              <div className="absolute bottom-4 left-4 text-2xl animate-bounce" style={{ animationDelay: '1s' }}>🌟</div>
              <div className="absolute top-1/2 right-6 text-xl animate-bounce" style={{ animationDelay: '1.5s' }}>💫</div>
              
              {/* Enhanced Logo Section */}
              <div className="mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 p-4 rounded-full inline-block shadow-2xl animate-pulse">
                  <Icon className="w-12 h-12 text-white animate-bounce" style={{ animationDuration: '1s' }} />
                </div>
                {/* Orbiting Celebration Icons */}
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '8s' }}>
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-xl animate-bounce">🎉</div>
                  <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 text-xl animate-bounce" style={{ animationDelay: '0.5s' }}>⭐</div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-xl animate-bounce" style={{ animationDelay: '1s' }}>✨</div>
                  <div className="absolute top-1/2 -left-2 transform -translate-y-1/2 text-xl animate-bounce" style={{ animationDelay: '1.5s' }}>🏆</div>
                </div>
              </div>

              {/* Enhanced Title */}
              <div className="text-center mb-6 relative z-10">
                <h1 className="text-3xl sm:text-4xl font-black mb-3 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent animate-pulse">
                  {isLastLevel ? '🎊 MISI SELESAI! 🎊' : '🎉 LEVEL SELESAI! 🎉'}
                </h1>
                <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full animate-pulse"></div>
              </div>

              {/* Enhanced Category Info */}
              <div className="mb-6 relative z-10">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 mb-4 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                  <h2 className="text-xl sm:text-2xl font-black text-gray-800 mb-2 relative z-10">
                    {category.name}
                  </h2>
                  <p className="text-sm text-gray-600 relative z-10">{category.description}</p>
                </div>

                {/* Enhanced Score Display */}
                <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 rounded-2xl p-6 relative overflow-hidden shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                  <div className="text-center relative z-10">
                    <div className="text-5xl sm:text-6xl font-black mb-2 animate-bounce" style={{ color: category.color, animationDuration: '1.5s' }}>
                      {Math.round(categoryScore)}
                    </div>
                    <div className="text-sm font-bold text-gray-700 mb-2">Skor Aspek</div>
                    <div className="flex justify-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full ${
                            i < Math.floor(categoryScore / 20) ? 'bg-yellow-400' : 'bg-gray-300'
                          } animate-pulse`}
                          style={{ animationDelay: `${i * 0.1}s` }}
                        ></div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute top-2 right-2 text-2xl animate-ping">✨</div>
                  <div className="absolute bottom-2 left-2 text-xl animate-ping" style={{ animationDelay: '0.5s' }}>⭐</div>
                </div>
              </div>

              {/* Enhanced Achievement Badge */}
              <div className="flex justify-center mb-6 relative z-10">
                {categoryScore >= 80 && (
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-6 py-3 rounded-full font-bold text-sm transform animate-bounce hover:scale-110 transition-transform shadow-xl" style={{ animationDelay: '0.5s' }}>
                    🏆 Excellent! Luar Biasa!
                  </div>
                )}
                {categoryScore >= 60 && categoryScore < 80 && (
                  <div className="bg-gradient-to-r from-blue-400 to-blue-600 text-white px-6 py-3 rounded-full font-bold text-sm transform animate-bounce hover:scale-110 transition-transform shadow-xl" style={{ animationDelay: '0.5s' }}>
                    💎 Great! Hebat Sekali!
                  </div>
                )}
                {categoryScore < 60 && (
                  <div className="bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-full font-bold text-sm transform animate-bounce hover:scale-110 transition-transform shadow-xl" style={{ animationDelay: '0.5s' }}>
                    ✨ Good! Terus Semangat!
                  </div>
                )}
              </div>

              {/* Enhanced Action Section */}
              <div className="relative z-10">
                {!isLastLevel ? (
                  <>
                    {/* Next Level Preview */}
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 mb-4 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                      <div className="text-center relative z-10">
                        <div className="text-lg font-black text-gray-700 mb-3">
                          🔓 Level Berikutnya Terbuka!
                        </div>
                        {currentCategory + 1 < categories.length && (
                          <div className="flex items-center justify-center gap-3 bg-white/80 rounded-full px-4 py-2 shadow-lg">
                            <span className="text-sm font-semibold text-purple-600">Selanjutnya:</span>
                            <div className="flex items-center gap-2">
                              {React.createElement(categories[currentCategory + 1].icon, {
                                className: "w-5 h-5 animate-pulse",
                                style: { color: categories[currentCategory + 1].color }
                              })}
                              <span className="text-sm font-bold text-gray-700">{categories[currentCategory + 1].name}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Enhanced Continue Button */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-lg opacity-30 animate-pulse"></div>
                      <button
                        onClick={handleNextLevel}
                        className="relative w-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white py-4 px-8 rounded-full text-lg font-bold hover:from-purple-700 hover:via-pink-700 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center justify-center gap-3 animate-pulse"
                      >
                        <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '2s' }} />
                        Lanjut ke Level Berikutnya
                        <ArrowRight className="w-5 h-5 animate-bounce" style={{ animationDelay: '0.5s' }} />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Mission Complete */}
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-4 mb-4 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                      <div className="text-center relative z-10">
                        <div className="text-lg font-black text-gray-700 mb-2">
                          🎊 Semua Level Selesai! 🎊
                        </div>
                        <p className="text-sm text-gray-600">
                          Selamat! Anda telah menyelesaikan semua asesmen kecerdasan
                        </p>
                      </div>
                    </div>
                    
                    {/* Enhanced Results Button */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-blue-500 rounded-full blur-lg opacity-30 animate-pulse"></div>
                      <button
                        onClick={handleNextLevel}
                        className="relative w-full bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 text-white py-4 px-8 rounded-full text-lg font-bold hover:from-green-600 hover:via-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center justify-center gap-3 animate-pulse"
                      >
                        <Award className="w-5 h-5 animate-spin" style={{ animationDuration: '2s' }} />
                        Lihat Hasil Asesmen
                        <Sparkles className="w-5 h-5 animate-bounce" style={{ animationDelay: '0.5s' }} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="mt-3 flex justify-center gap-1">
              {categories.map((cat, idx) => (
                <div
                  key={cat.id}
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-all transform ${completedCategories.includes(cat.id) || idx === currentCategory
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 scale-110'
                    : 'bg-gray-300'
                    }`}
                >
                  {completedCategories.includes(cat.id) || idx === currentCategory ? (
                    <span className="text-xs">⭐</span>
                  ) : (
                    <span className="text-gray-500 text-xs">🔒</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }
    //  Transition Next Level Card
    const isLastLevel = currentCategory === categories.length - 1;


    if (showTransition && !isLastLevel) {
      const NextIcon = categories[currentCategory + 1].icon;
      const nextCategory = categories[currentCategory + 1];

      return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-600 to-pink-600 flex items-center justify-center p-4 relative overflow-hidden">
          {/* Enhanced Animated Background */}
          <div className="absolute inset-0">
            {/* Floating Sparkles */}
            {[...Array(50)].map((_, i) => (
              <div
                key={`transition-sparkle-${i}`}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                  opacity: Math.random() * 0.8 + 0.2
                }}
              ></div>
            ))}
            
            {/* Celebration Elements */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div
                  key={`celebration-${i}`}
                  className="absolute animate-bounce text-2xl"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${2 + Math.random() * 2}s`
                  }}
                >
                  {['🎉', '✨', '🌟', '💫', '🎊'][Math.floor(Math.random() * 5)]}
                </div>
              ))}
            </div>
            
            {/* Larger Floating Elements */}
            <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '4s' }}></div>
            <div className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '5s' }}></div>
          </div>

          {/* Enhanced Transition Card */}
          <div className="relative z-10 text-center max-w-md w-full">
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500 relative border border-white/20 overflow-hidden">
              {/* Card Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent animate-pulse"></div>
              <div className="absolute top-4 right-4 text-2xl animate-bounce" style={{ animationDelay: '0.5s' }}>🚀</div>
              <div className="absolute bottom-4 left-4 text-xl animate-bounce" style={{ animationDelay: '1s' }}>⭐</div>
              
              {/* Enhanced Logo Section */}
              <div className="mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <div className="relative p-6 rounded-full inline-block" style={{ backgroundColor: `${nextCategory.color}20` }}>
                  <NextIcon className="w-16 h-16 animate-pulse" style={{ color: nextCategory.color, animationDuration: '2s' }} />
                </div>
                {/* Orbiting Elements */}
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '8s' }}>
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-yellow-400 rounded-full animate-bounce"></div>
                  <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 w-3 h-3 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
                  <div className="absolute top-1/2 -left-2 transform -translate-y-1/2 w-3 h-3 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '1.5s' }}></div>
                </div>
              </div>

              {/* Enhanced Title */}
              <div className="mb-6 relative z-10">
                <h1 className="text-3xl font-black mb-3 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent animate-pulse">
                  🔓 Level Baru Terbuka!
                </h1>
                <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full animate-pulse"></div>
              </div>

              {/* Enhanced Category Info */}
              <div className="mb-6 relative z-10">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                  <h2 className="text-2xl font-black text-gray-800 mb-2 relative z-10">
                    {nextCategory.name}
                  </h2>
                  <p className="text-sm text-gray-600 relative z-10">{nextCategory.description}</p>
                </div>
              </div>

              {/* Enhanced Ready Message */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                <div className="relative z-10">
                  <div className="text-lg font-bold text-gray-700 mb-2">
                    ✨ Bersiap untuk Petualangan Baru!
                  </div>
                  <p className="text-sm text-gray-600">
                    Level berikutnya akan dimulai dalam beberapa detik...
                  </p>
                </div>
              </div>

              {/* Loading Animation */}
              <div className="mt-6 flex justify-center">
                <div className="flex space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-600 to-pink-600 p-4 md:p-8 relative overflow-hidden">
        {/* Enhanced Animated Background */}
        <div className="absolute inset-0">
          {/* Floating Sparkles */}
          {[...Array(40)].map((_, i) => (
            <div
              key={`quiz-sparkle-${i}`}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                opacity: Math.random() * 0.6 + 0.2
              }}
            ></div>
          ))}

          {/* Larger Floating Elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '4s' }}></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '5s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-gradient-to-r from-pink-400 to-red-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '3.5s' }}></div>
          <div className="absolute bottom-40 right-1/3 w-18 h-18 bg-gradient-to-r from-green-400 to-teal-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '4.5s' }}></div>

          {/* Orbiting Elements around Quiz Area */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
            <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
              <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              <div className="absolute top-1/2 right-10 transform -translate-y-1/2 w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              <div className="absolute top-1/2 left-10 transform -translate-y-1/2 w-3 h-3 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto relative z-10">
          {/* Enhanced Progress Section */}
          <div className="mb-4 bg-white/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-white/20">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600 animate-spin" style={{ animationDuration: '3s' }} />
                <span className="text-purple-600 font-bold text-sm">Progress: {Math.round(progress)}%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-purple-600 font-bold text-sm">Level {currentCategory + 1}/8</span>
                <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{currentCategory + 1}</span>
                </div>
              </div>
            </div>
            <div className="relative h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full overflow-hidden shadow-inner">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
              <div
                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 transition-all duration-1000 rounded-full shadow-lg relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
              </div>
            </div>
          </div>

          <div className="mb-4 bg-white/90 backdrop-blur-lg rounded-xl p-2 sm:p-3 shadow-lg">
            <div className="flex items-center justify-between overflow-x-auto pb-1 gap-1">
              {categories.map((cat, idx) => {
                const CatIcon = cat.icon;
                const isCompleted = completedCategories.includes(cat.id);
                const isCurrent = idx === currentCategory;
                const isLocked = idx > currentCategory;

                return (
                  <div key={cat.id} className="flex items-center">
                    <div className={`flex flex-col items-center min-w-[40px] sm:min-w-[60px] transition-all ${isCurrent ? 'scale-110' : ''
                      }`}>
                      <div className={`w-8 h-8 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mb-1 transition-all ${isCompleted
                        ? 'bg-gradient-to-r from-green-400 to-green-600 shadow-lg'
                        : isCurrent
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg animate-pulse'
                          : isLocked
                            ? 'bg-gray-300'
                            : 'bg-gray-400'
                        }`}>
                        {isCompleted ? (
                          <span className="text-sm sm:text-2xl">✓</span>
                        ) : isLocked ? (
                          <span className="text-sm sm:text-xl">🔒</span>
                        ) : (
                          <CatIcon className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                        )}
                      </div>
                    </div>
                    {idx < categories.length - 1 && (
                      <div className={`w-4 sm:w-8 h-1 mb-4 sm:mb-6 transition-all ${isCompleted ? 'bg-green-400' : 'bg-white/30'
                        }`}></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Enhanced Category Header */}
          <div className="flex items-center justify-center gap-4 mb-6 bg-white/95 backdrop-blur-xl py-4 px-6 rounded-2xl shadow-2xl border border-white/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
              <div className="relative p-3 rounded-full" style={{ backgroundColor: `${category.color}20` }}>
                <Icon className="w-10 h-10 animate-pulse" style={{ color: category.color, animationDuration: '2s' }} />
              </div>
              {/* Orbiting Mini Sparkles */}
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '8s' }}>
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-400 rounded-full animate-bounce"></div>
                <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 -left-1 transform -translate-y-1/2 w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '1.5s' }}></div>
              </div>
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-black text-gray-800 mb-1">{category.name}</h3>
              <p className="text-sm text-gray-600">{category.description}</p>
            </div>
          </div>

          {/* Enhanced Question Card */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 mb-6 transform hover:scale-105 transition-all duration-300 border border-white/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent animate-pulse"></div>
            <div className="absolute top-4 right-4 text-2xl animate-bounce" style={{ animationDelay: '0.5s' }}>✨</div>
            <div className="absolute bottom-4 left-4 text-xl animate-bounce" style={{ animationDelay: '1s' }}>💫</div>

            <div className="relative z-10">
              <div className="text-center mb-6">
                <div className="inline-block bg-gradient-to-r from-purple-100 to-pink-100 rounded-full px-4 py-2 mb-4">
                  <span className="text-sm font-bold text-purple-600">Pertanyaan {currentQuestion + 1} dari 10</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 leading-relaxed">
                  {questions[category.id as keyof typeof questions][currentQuestion]}
                </h2>
              </div>

              {/* Enhanced Answer Options */}
              <div className="space-y-4">
                {[
                  { label: 'Sangat Tidak Setuju', value: 1, color: 'from-red-400 to-red-500', emoji: '😞' },
                  { label: 'Tidak Setuju', value: 2, color: 'from-orange-400 to-orange-500', emoji: '😐' },
                  { label: 'Netral', value: 3, color: 'from-yellow-400 to-yellow-500', emoji: '😊' },
                  { label: 'Setuju', value: 4, color: 'from-green-400 to-green-500', emoji: '😄' },
                  { label: 'Sangat Setuju', value: 5, color: 'from-blue-400 to-blue-500', emoji: '🤩' }
                ].map((option) => {
                  const categoryId = categories[currentCategory].id;
                  const isSelected = answers[categoryId]?.[currentQuestion] === option.value;
                  return (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(option.value)}
                      className={`w-full bg-gradient-to-r ${option.color} text-white py-4 px-6 rounded-2xl text-sm font-bold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-between relative overflow-hidden ${isSelected ? 'ring-4 ring-white ring-opacity-50 scale-105 shadow-2xl' : ''
                        }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse opacity-0 hover:opacity-100 transition-opacity"></div>
                      <div className="flex items-center gap-3 relative z-10">
                        <span className="text-xl">{option.emoji}</span>
                        <span>{option.label}</span>
                      </div>
                      {isSelected && (
                        <div className="relative z-10">
                          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                            <span className="text-sm">✓</span>
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Enhanced Navigation */}
          <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-4 mb-6 border border-white/20">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className={`flex items-center gap-3 px-6 py-3 rounded-full font-bold transition-all text-sm w-full sm:w-auto justify-center relative overflow-hidden ${currentQuestion === 0
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-gray-100 to-gray-200 text-purple-600 hover:from-purple-50 hover:to-pink-50 transform hover:scale-105 shadow-lg'
                  }`}
              >
                {currentQuestion !== 0 && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse opacity-0 hover:opacity-100 transition-opacity"></div>
                )}
                <ArrowRight className="w-5 h-5 rotate-180 relative z-10" />
                <span className="relative z-10">Sebelumnya</span>
              </button>

              <div className="text-center order-first sm:order-none bg-gradient-to-r from-purple-100 to-pink-100 rounded-full px-6 py-3">
                <div className="text-xs text-purple-600 font-semibold mb-1">Progress</div>
                <div className="text-lg font-black text-purple-700">
                  {currentQuestion + 1} / 10
                </div>
              </div>

              <button
                onClick={handleNext}
                disabled={!answers[categories[currentCategory].id]?.[currentQuestion]}
                className={`flex items-center gap-3 px-6 py-3 rounded-full font-bold transition-all text-sm w-full sm:w-auto justify-center relative overflow-hidden ${!answers[categories[currentCategory].id]?.[currentQuestion]
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : currentQuestion === 9
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 transform hover:scale-105 shadow-lg'
                      : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 shadow-lg'
                  }`}
              >
                {answers[categories[currentCategory].id]?.[currentQuestion] && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                )}
                <span className="relative z-10">
                  {currentQuestion === 9 ? (
                    currentCategory === categories.length - 1 ? 'Selesai' : 'Level Berikutnya'
                  ) : (
                    'Selanjutnya'
                  )}
                </span>
                <ArrowRight className="w-5 h-5 relative z-10" />
              </button>
            </div>
          </div>

          {/* Enhanced Question Navigator */}
          <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-4 border border-white/20">
            <div className="text-center mb-3">
              <span className="text-sm font-bold text-purple-600">Navigasi Pertanyaan</span>
            </div>
            <div className="flex justify-center gap-2 flex-wrap">
              {[...Array(10)].map((_, idx) => {
                const categoryId = categories[currentCategory].id;
                const isAnswered = answers[categoryId]?.[idx] !== undefined;
                const isCurrent = idx === currentQuestion;
                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentQuestion(idx)}
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full transition-all font-bold text-xs flex items-center justify-center relative overflow-hidden ${isCurrent
                        ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white scale-110 shadow-xl animate-pulse'
                        : isAnswered
                          ? 'bg-gradient-to-r from-green-400 to-green-500 text-white hover:from-green-500 hover:to-green-600 transform hover:scale-110'
                          : 'bg-gradient-to-r from-gray-200 to-gray-300 text-gray-600 hover:from-purple-100 hover:to-pink-100 hover:text-purple-600 transform hover:scale-110'
                      }`}
                  >
                    {(isCurrent || isAnswered) && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                    )}
                    <span className="relative z-10">
                      {isAnswered && !isCurrent ? '✓' : idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ResultsScreen = () => {
    const scores = calculateScores();
    const topCategories = getTopCategories();
    const maxScore = Math.max(...Object.values(scores));

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-600 to-pink-600 p-4 md:p-6 overflow-y-auto relative">
        {/* Enhanced Animated Background */}
        <div className="absolute inset-0">
          {/* Floating Sparkles */}
          {[...Array(60)].map((_, i) => (
            <div
              key={`results-sparkle-${i}`}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                opacity: Math.random() * 0.6 + 0.2
              }}
            ></div>
          ))}
          
          {/* Celebration Elements */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(25)].map((_, i) => (
              <div
                key={`celebration-${i}`}
                className="absolute animate-bounce text-xl"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              >
                {['🎉', '🎆', '✨', '🌟', '💫', '🏆', '🎊'][Math.floor(Math.random() * 7)]}
              </div>
            ))}
          </div>
          
          {/* Larger Floating Elements */}
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-10 animate-bounce" style={{ animationDelay: '0s', animationDuration: '6s' }}></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-10 animate-bounce" style={{ animationDelay: '2s', animationDuration: '8s' }}></div>
          <div className="absolute top-1/2 left-10 w-24 h-24 bg-gradient-to-r from-pink-400 to-red-500 rounded-full opacity-10 animate-bounce" style={{ animationDelay: '1s', animationDuration: '7s' }}></div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Enhanced Header */}
          <div className="text-center mb-8">
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 relative overflow-hidden">
              {/* Header Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent animate-pulse"></div>
              <div className="absolute top-4 right-4 text-3xl animate-bounce" style={{ animationDelay: '0.5s' }}>🎆</div>
              <div className="absolute bottom-4 left-4 text-2xl animate-bounce" style={{ animationDelay: '1s' }}>🏆</div>
              
              {/* Enhanced Logo Section */}
              <div className="mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 p-6 rounded-full inline-block shadow-2xl animate-pulse">
                  <Award className="w-16 h-16 text-white animate-bounce" style={{ animationDuration: '2s' }} />
                </div>
                {/* Orbiting Achievement Icons */}
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '10s' }}>
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-2xl animate-bounce">🌟</div>
                  <div className="absolute top-1/2 -right-3 transform -translate-y-1/2 text-2xl animate-bounce" style={{ animationDelay: '0.5s' }}>✨</div>
                  <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 text-2xl animate-bounce" style={{ animationDelay: '1s' }}>💫</div>
                  <div className="absolute top-1/2 -left-3 transform -translate-y-1/2 text-2xl animate-bounce" style={{ animationDelay: '1.5s' }}>🎉</div>
                </div>
              </div>

              {/* Enhanced Title */}
              <div className="relative z-10">
                <h1 className="text-4xl sm:text-5xl font-black mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent animate-pulse">
                  🎊 Hasil Asesmen 🎊
                </h1>
                <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full animate-pulse mb-4"></div>
                {userName && (
                  <h2 className="text-2xl font-bold text-purple-700 mb-2">Selamat {userName}!</h2>
                )}
                <p className="text-gray-600 text-lg font-semibold">Temukan potensi tersembunyi Anda dan raih masa depan gemilang!</p>
              </div>
            </div>
          </div>

          {/* Enhanced Scores Grid */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {categories.map((category, idx) => {
              const Icon = category.icon;
              const score = scores[category.id] || 0;
              const isTopScore = score === maxScore;

              return (
                <div 
                  key={category.id} 
                  className={`bg-white/95 backdrop-blur-xl rounded-2xl p-5 shadow-2xl hover:shadow-3xl transition-all duration-300 border border-white/20 relative overflow-hidden transform hover:scale-105 ${
                    isTopScore ? 'ring-2 ring-yellow-400 ring-opacity-50' : ''
                  }`}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  {/* Card Background Effects */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent animate-pulse"></div>
                  {isTopScore && (
                    <>
                      <div className="absolute top-2 right-2 text-xl animate-bounce">🏆</div>
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
                    </>
                  )}
                  
                  <div className="flex items-center gap-4 mb-4 relative z-10">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-xl blur-lg opacity-30 animate-pulse" style={{ backgroundColor: category.color }}></div>
                      <div className="relative p-3 rounded-xl" style={{ backgroundColor: `${category.color}20` }}>
                        <Icon className="w-8 h-8 animate-pulse" style={{ color: category.color, animationDuration: '2s' }} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-black text-gray-800 mb-1">{category.name}</h3>
                      <p className="text-sm text-gray-600">{category.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-black mb-1 animate-pulse" style={{ color: category.color }}>
                        {Math.round(score)}
                      </div>
                      <div className="text-xs text-gray-500 font-semibold">dari 100</div>
                    </div>
                  </div>

                  {/* Enhanced Progress Bar */}
                  <div className="relative">
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                      <div
                        className="h-full rounded-full transition-all duration-2000 shadow-lg relative overflow-hidden"
                        style={{
                          width: `${score}%`,
                          background: `linear-gradient(90deg, ${category.color}80, ${category.color})`,
                          boxShadow: isTopScore ? `0 0 15px ${category.color}80` : 'none'
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                      </div>
                    </div>
                    
                    {/* Score Stars */}
                    <div className="flex justify-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => {
                        const goldStars = Math.floor(score / 20);
                        const isGold = i < goldStars;
                        return (
                          <div
                            key={i}
                            className="text-sm animate-pulse"
                            style={{ animationDelay: `${i * 0.1}s` }}
                          >
                            {isGold ? '⭐' : '☆'}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enhanced Career Recommendations */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl mb-8 border border-white/20 relative overflow-hidden">
            {/* Card Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent animate-pulse"></div>
            <div className="absolute top-4 right-4 text-2xl animate-bounce" style={{ animationDelay: '0.5s' }}>🚀</div>
            <div className="absolute bottom-4 left-4 text-xl animate-bounce" style={{ animationDelay: '1s' }}>🎯</div>
            
            {/* Enhanced Header */}
            <div className="text-center mb-8 relative z-10">
              <h2 className="text-3xl sm:text-4xl font-black mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent animate-pulse">
                🎆 Rekomendasi Karir 🎆
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full animate-pulse mb-4"></div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                <p className="text-gray-700 text-base font-semibold relative z-10">
                  Berdasarkan kekuatan Anda di bidang{' '}
                  {topCategories.map((cat, idx) => (
                    cat && (
                      <span key={cat.id}>
                        <strong className="font-black" style={{ color: cat.color }}>{cat.name}</strong>
                        {idx < topCategories.length - 1 && (idx === topCategories.length - 2 ? ' dan ' : ', ')}
                      </span>
                    )
                  ))}
                </p>
              </div>
            </div>

            {/* Enhanced Career Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
              {topCategories.map((category, idx) => (
                category && (
                  <div 
                    key={category.id} 
                    className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 transform hover:scale-105"
                    style={{ animationDelay: `${idx * 0.2}s` }}
                  >
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative">
                        <div className="absolute inset-0 rounded-lg blur-lg opacity-30 animate-pulse" style={{ backgroundColor: category.color }}></div>
                        <div className="relative p-2 rounded-lg" style={{ backgroundColor: `${category.color}20` }}>
                          {React.createElement(category.icon, { 
                            className: "w-6 h-6 animate-pulse", 
                            style: { color: category.color, animationDuration: '2s' }
                          })}
                        </div>
                      </div>
                      <h3 className="font-black text-lg" style={{ color: category.color }}>
                        {category.name}
                      </h3>
                    </div>
                    
                    {/* Career List */}
                    <ul className="space-y-3">
                      {careerRecommendations[category.id as keyof typeof careerRecommendations]?.slice(0, 6).map((career, careerIdx) => (
                        <li 
                          key={careerIdx} 
                          className="flex items-center gap-3 text-gray-700 text-sm font-medium hover:text-gray-900 transition-colors p-2 rounded-lg hover:bg-gray-50"
                          style={{ animationDelay: `${careerIdx * 0.1}s` }}
                        >
                          <div 
                            className="w-2 h-2 rounded-full flex-shrink-0 animate-pulse" 
                            style={{ backgroundColor: category.color }}
                          ></div>
                          <span className="flex-1">{career}</span>
                          <div className="text-xs opacity-50">✨</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              ))}
            </div>
          </div>

          {/* Enhanced Action Button */}
          <div className="flex justify-center">
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent animate-pulse"></div>
              <div className="relative z-10">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-black text-gray-800 mb-2">
                    🔄 Ingin Mencoba Lagi?
                  </h3>
                  <p className="text-sm text-gray-600">
                    Ulangi asesmen untuk hasil yang lebih akurat
                  </p>
                </div>
                
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-lg opacity-30 animate-pulse"></div>
                  <button
                    onClick={() => {
                      setCurrentScreen('intro');
                      setCurrentCategory(0);
                      setCurrentQuestion(0);
                      setAnswers({});
                      setCompletedCategories([]);
                      setUserName('');
                    }}
                    className="relative w-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white py-4 px-8 rounded-full text-lg font-bold hover:from-purple-700 hover:via-pink-700 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center justify-center gap-3 animate-pulse"
                  >
                    <RotateCcw className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} />
                    Ulangi Tes Asesmen
                    <Sparkles className="w-5 h-5 animate-bounce" style={{ animationDelay: '0.5s' }} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="font-sans">
      {currentScreen === 'splash' && <SplashScreen />}
      {currentScreen === 'intro' && <IntroScreen />}
      {currentScreen === 'name' && <NameInputScreen />}
      {currentScreen === 'quiz' && <QuizScreen />}
      {currentScreen === 'results' && <ResultsScreen />}
    </div>
  );
};

export default SkillSparks;