import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  Mail, 
  ExternalLink, 
  CheckCircle2, 
  Trash2, 
  Plus, 
  Code, 
  Briefcase, 
  User, 
  Sparkles,
  Layers,
  ChevronDown,
  ChevronUp,
  Eye,
  Bot, 
  X, 
  Send
} from 'lucide-react';

// 🌟 خلفية النجوم والشهب الناعمة المتطايرة
const CosmicBackground = () => {
  const stars = Array.from({ length: 30 });
  const shootingStars = Array.from({ length: 2 });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {stars.map((_, i) => {
        const size = Math.random() * 2 + 1;
        return (
          <motion.div
            key={`star-${i}`}
            className="absolute rounded-full bg-purple-300 shadow-[0_0_6px_#c084fc]"
            style={{
              width: size,
              height: size,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 3,
            }}
          />
        );
      })}

      {shootingStars.map((_, i) => (
        <motion.div
          key={`shooting-star-${i}`}
          className="absolute h-[1px] bg-gradient-to-r from-transparent via-purple-300/80 to-white/90 rounded-full shadow-[0_0_8px_#c084fc]"
          style={{
            width: '70px',
            top: `${20 + i * 45}%`, 
            left: `${10 + i * 50}%`,
            rotate: '-25deg',
          }}
          animate={{
            x: [0, 120],
            y: [0, 60],
            opacity: [0, 0.7, 0],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            repeatDelay: 8 + i * 5,
            ease: "easeInOut",
            delay: i * 4,
          }}
        />
      ))}
    </div>
  );
};

export default function App() {
  // --- حالة إظهار المزيد من المشاريع ---
  const [showAllProjects, setShowAllProjects] = useState(false);

  // --- حالة قائمة المهام المتقدمة (Nested Tasks State مع Subtasks) ---
  const [tasks, setTasks] = useState([
    { 
      id: 1, 
      text: 'Master React & Framer Motion', 
      completed: false,
      subtasks: [
        { id: 101, text: 'Learn Framer Motion Animations', completed: true },
        { id: 102, text: 'Build Interactive Chatbot Component', completed: true }
      ]
    },
    { 
      id: 2, 
      text: 'Deploy Portfolio on Vercel', 
      completed: false,
      subtasks: [
        { id: 201, text: 'Connect GitHub Repo', completed: false }
      ]
    }
  ]);

  const [newTask, setNewTask] = useState('');
  const [newSubtasks, setNewSubtasks] = useState({});

  // إضافة هدف رئيسي
  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false, subtasks: [] }]);
    setNewTask('');
  };

  // حذف هدف رئيسي
  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // إضافة مهمة فرعية
  const addSubtask = (taskId, e) => {
    e.preventDefault();
    const subText = newSubtasks[taskId];
    if (!subText || !subText.trim()) return;

    setTasks(tasks.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          subtasks: [...t.subtasks, { id: Date.now(), text: subText, completed: false }]
        };
      }
      return t;
    }));

    setNewSubtasks({ ...newSubtasks, [taskId]: '' });
  };

  // التبديل بين حالة إنجاز المهمة الفرعية
  const toggleSubtask = (taskId, subtaskId) => {
    setTasks(tasks.map(t => {
      if (t.id === taskId) {
        const updatedSubs = t.subtasks.map(st => st.id === subtaskId ? { ...st, completed: !st.completed } : st);
        const allCompleted = updatedSubs.length > 0 && updatedSubs.every(st => st.completed);
        return { ...t, subtasks: updatedSubs, completed: allCompleted };
      }
      return t;
    }));
  };

  // حذف مهمة فرعية
  const deleteSubtask = (taskId, subtaskId) => {
    setTasks(tasks.map(t => {
      if (t.id === taskId) {
        return { ...t, subtasks: t.subtasks.filter(st => st.id !== subtaskId) };
      }
      return t;
    }));
  };

  // حساب نسبة التقدم الشاملة
  const calculateTotalProgress = () => {
    let totalItems = 0;
    let completedItems = 0;

    tasks.forEach(t => {
      if (t.subtasks.length === 0) {
        totalItems += 1;
        if (t.completed) completedItems += 1;
      } else {
        t.subtasks.forEach(st => {
          totalItems += 1;
          if (st.completed) completedItems += 1;
        });
      }
    });

    return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  };

  // --- حالة الروبوت الذكي (AI Chatbot State) ---
  const [isBotOpen, setIsBotOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hi! I'm Joury's AI assistant 🤖. Ask me about her skills, experience, or projects!" }
  ]);
  const [chatInput, setChatInput] = useState('');

  // دالة التعامل مع الرسائل بذكاء وتحليل النصوص
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const userQuery = chatInput.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userQuery }]);
    setChatInput('');
    
    setTimeout(() => {
      const q = userQuery.toLowerCase();
      let botResponse = "";

      if (q.includes("project") || q.includes("مشاريع") || q.includes("مشروع") || q.includes("work")) {
        botResponse = "Joury has developed awesome projects including an AI Student Assistant (RAG), Event Management System in Java, Computer Vision Suite with OpenCV, and ROS 2 Robotics Controllers! 🚀";
      } else if (q.includes("experience") || q.includes("internship") || q.includes("خبرة") || q.includes("تدريب") || q.includes("smart") || q.includes("nighat")) {
        botResponse = "Joury is currently an AI Vision Specialist Intern at Nighat (نقاة) and previously completed a 2-month internship as a Full-Stack Robotic Engineer at Smart Methods! 💼";
      } else if (q.includes("skill") || q.includes("language") || q.includes("مهارات") || q.includes("لغات") || q.includes("tech")) {
        botResponse = "Joury specializes in Python, React, Java, C++, ROS 2, OpenCV, MySQL, and Agentic AI architectures! 💻✨";
      } else if (q.includes("contact") || q.includes("email") || q.includes("github") || q.includes("تواصل") || q.includes("ايميل")) {
        botResponse = "You can reach Joury via email at joorysalih9@gmail.com or check her GitHub at github.com/joury-saleh 📬";
      } else if (q.includes("who") || q.includes("joury") || q.includes("جوري") || q.includes("من")) {
        botResponse = "Joury Alkhuzaim is a Computer Science graduate and Aspiring Developer passionate about AI, Computer Vision, and Full-Stack software development! 🌟";
      } else {
        botResponse = "I am trained specifically to answer questions about Joury's projects, training experience, and software skills. How can I assist you regarding her portfolio? 🤖";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 500);
  };

  // --- قائمة المشاريع الكاملة ---
  const allProjects = [
    {
      title: "Intelligent Web Platform (RAG & Agentic AI)",
      description: "An advanced academic student assistance platform utilizing Agentic AI architecture and Retrieval-Augmented Generation.",
      tags: ["Groq API", "Python", "RAG", "Agentic AI"],
      link: "https://qu-assistant-khaki.vercel.app/"
    },
    {
      title: "Event Management System",
      description: "A multi-role Java application with MySQL integration, role-based access control, ticket code generation, and automated email notifications.",
      tags: ["Java", "MySQL", "JDBC", "JavaMail API", "OOP"],
      link: "https://github.com/Joury-Saleh/Event-Mangement-System"
    },
    {
      title: "Computer Vision Models Suite",
      description: "A collection of OpenCV & dlib applications for real-time age, gender, eye-blink, and MobileNet object detection with face landmark tracking.",
      tags: ["Python", "OpenCV", "dlib", "Computer Vision", "Deep Learning"],
      link: "https://github.com/Joury-Saleh/openCV-Models/"
    },
    {
      title: "Arabic AI Voice Assistant",
      description: "Continuous Arabic voice interaction assistant powered by Speech Recognition, Cohere LLM API, gTTS, and Pygame audio playback.",
      tags: ["Python", "Cohere LLM", "gTTS", "Speech Recognition", "Pygame"],
      link: "https://github.com/Joury-Saleh/Arabic-Voice-Assistant-using-Cohere"
    },
    {
      title: "Interactive User Management System",
      description: "Dynamic web solution featuring real-time status toggling, prepared SQL statements against vulnerabilities, and persistent MySQL database operations.",
      tags: ["PHP", "MySQL", "JavaScript", "HTML5/CSS3", "Web Security"],
      link: "https://github.com/Joury-Saleh/Interactive-User-Management-System"
    }, 
    {
      title: "ROS 2 Autonomous Turtlesim Control",
      description: "Autonomous motion control simulation in ROS 2 using Twist velocity commands, node spawner services, and geometric pattern trajectory algorithms.",
      tags: ["ROS 2", "Robotics", "Linux/Ubuntu", "Publisher/Subscriber"],
      link: "https://github.com/Joury-Saleh/ros2-turtlesim-motion"
    },
    {
      title: "6-DOF Robot Arm Controller",
      description: "A web interface for controlling a 6-axis robotic arm with real-time motor synchronization, MySQL pose management, and PHP backend integration.",
      tags: ["PHP", "MySQL", "JavaScript", "Robotics Control", "Full-Stack"],
      link: "https://github.com/Joury-Saleh/robot-arm-dashboard/"
    },
    {
      title: "Teachable Machine Image Classifier",
      description: "A lightweight image classification pipeline in Python leveraging TensorFlow & Keras for preprocessing, confidence scoring, and dynamic class prediction.",
      tags: ["Python", "TensorFlow", "Keras", "Deep Learning", "Pillow"],
      link: "https://github.com/Joury-Saleh/Image-Recognition-Model"
    },
    {
      title: "Learning Hub Website",
      description: "A curated single-page platform designed to help beginners explore essential coding & tech topics including Python, Web Dev, Git, and AI.",
      tags: ["HTML5", "CSS3", "JavaScript", "Web Design"],
      link: "https://joury-saleh.github.io/Learning--Hub/"
    }
  ];

  // عرض أول 3 مشاريع أو الكل حسب الزر
  const displayedProjects = showAllProjects ? allProjects : allProjects.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0b0c10] text-gray-100 px-4 md:px-12 py-8 selection:bg-purple-500 selection:text-white relative overflow-hidden">
      
      {/* خلفية النجوم والشهب */}
      <CosmicBackground />

      {/* دوائر الإضاءة الخلفية البنفسجية */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />

      <main className="max-w-5xl mx-auto space-y-24 relative z-10">
        
        {/* 1. HERO / PROFILE SECTION */}
        <section className="pt-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold tracking-wide">
              <Sparkles size={14} /> Aspiring Developer & Tech Enthusiast
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400">Joury Alkhuzaim</span>
            </h1>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Computer Science Graduate passionate about building intelligent web applications, computer vision systems, and full-stack software solutions.
            </p>
            
            {/* Social & Contact Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2 justify-center md:justify-start">
              <a href="https://github.com/joury-saleh" target="_blank" rel="noreferrer" className="glass-card p-3 rounded-xl hover:bg-white/10 transition flex items-center gap-2 text-sm text-gray-300">
                <Globe size={18} /> GitHub
              </a>
              <a href="mailto:joorysalih9@gmail.com" className="glass-card p-3 rounded-xl hover:bg-white/10 transition flex items-center gap-2 text-sm text-gray-300">
                <Mail size={18} /> Contact Me
              </a>
            </div>
          </motion.div>

          {/* 3D Glass Avatar / AI Chat Bot Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`glass-card rounded-3xl flex flex-col shadow-2xl relative border border-white/10 transition-all duration-500 overflow-hidden ${
              isBotOpen ? 'w-full md:w-80 h-96' : 'w-64 h-64 hover:border-purple-500/40 cursor-pointer'
            }`}
          >
            <AnimatePresence mode="wait">
              {!isBotOpen ? (
                // --- واجهة الروبوت المغلق (الزر) ---
                <motion.div
                  key="badge-view"
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setIsBotOpen(true)}
                  className="w-full h-full flex flex-col items-center justify-center text-center p-8 group"
                >
                  <motion.div 
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center mb-4 shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform"
                  >
                    <Bot size={36} className="text-white" />
                  </motion.div>
                  <h3 className="font-bold text-white text-lg">Joury's AI</h3>
                  <p className="text-xs text-purple-300 mt-2 font-medium bg-purple-500/20 px-3 py-1 rounded-full border border-purple-500/30 flex items-center gap-1">
                    <Sparkles size={12} /> Ask about me!
                  </p>
                </motion.div>
              ) : (
                // --- واجهة الشات المفتوح ---
                <motion.div
                  key="chat-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full h-full flex flex-col bg-[#0b0c10]/50"
                >
                  {/* رأس الشات (Header) */}
                  <div className="flex justify-between items-center p-4 border-b border-white/10 bg-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center">
                        <Bot size={16} className="text-white" />
                      </div>
                      <span className="font-semibold text-sm text-white">Joury's Assistant</span>
                    </div>
                    <button 
                      onClick={() => setIsBotOpen(false)}
                      className="text-gray-400 hover:text-white transition p-1 bg-white/5 rounded-md hover:bg-red-500/20 hover:text-red-400"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {/* منطقة الرسائل */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-purple-500/30">
                    {messages.map((msg, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`text-xs p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                          msg.sender === 'user' 
                            ? 'bg-purple-600 text-white rounded-tr-sm' 
                            : 'bg-white/10 text-gray-200 border border-white/5 rounded-tl-sm'
                        }`}>
                          {msg.text}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* حقل الإدخال */}
                  <form onSubmit={handleSendMessage} className="p-3 border-t border-white/10 flex gap-2 bg-white/5">
                    <input 
                      type="text"
                      placeholder="Ask anything..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 text-xs focus:outline-none focus:border-purple-500 text-white"
                    />
                    <button 
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-500 text-white p-2.5 rounded-xl transition flex items-center justify-center"
                    >
                      <Send size={14} />
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* 2. TRAINING & EXPERIENCE SECTION */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Briefcase className="text-purple-400" size={24} />
            <h2 className="text-2xl md:text-3xl font-bold">Training & Experience</h2>
          </div>

          <div className="space-y-4">
            {/* الخبرة الحالية: Nighat */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden border border-purple-500/30 bg-purple-900/10"
            >
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
                <div className="flex items-center gap-4">
                  {/* شعار Nighat الحقيقي */}
                  <div className="w-14 h-14 rounded-2xl bg-white p-2 flex items-center justify-center shadow-lg shadow-purple-500/20 border border-white/20 shrink-0">
                    <img 
                      src="/nighat-logo.png" 
                      alt="Nighat Logo" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">AI Vision Specialist Intern</h3>
                    <a 
                      href="https://nighat.sa/" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-purple-400 hover:text-purple-300 text-sm font-medium inline-flex items-center gap-1 transition"
                    >
                      Nighat (شركة نقاة) <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
                <span className="text-xs text-purple-300 bg-purple-500/20 px-3 py-1 rounded-full border border-purple-500/30 w-max">
                  Present Internship
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Hands-on training in Computer Vision, AI Vision model workflows, dataset management with Roboflow, and integrating modern AI Vision capabilities into interactive React web applications.
              </p>
            </motion.div>

            {/* الخبرة السابقة: شركة الأساليب الذكية / Smart Methods */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
                <div className="flex items-center gap-4">
                  {/* شعار Smart Methods الحقيقي */}
                  <div className="w-14 h-14 rounded-2xl bg-white p-2 flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-white/20 shrink-0">
                    <img 
                      src="/smart-methods-logo.png" 
                      alt="Smart Methods Logo" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">Full-Stack Robotic Engineer Intern</h3>
                    <a 
                      href="https://s-m.com.sa/ar/index.html" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-purple-400 hover:text-purple-300 text-sm font-medium inline-flex items-center gap-1 transition"
                    >
                      Smart Methods Company (شركة الأساليب الذكية) <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
                <span className="text-xs text-purple-300 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20 w-max">
                  2 Months Internship
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Gained hands-on professional experience in software engineering and systems integration for robotics. Worked on building interface controls, integrating APIs, and managing full-stack workflows for automation applications.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 3. PORTFOLIO / PROJECTS GALLERY */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Layers className="text-purple-400" size={24} />
              <h2 className="text-2xl md:text-3xl font-bold">Featured Projects</h2>
            </div>
          </div>

          {/* شبكة المشاريع */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatePresence>
              {displayedProjects.map((proj, idx) => (
                <motion.div
                  key={proj.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="p-6 rounded-2xl flex flex-col justify-between space-y-4 border border-purple-500/20 bg-gradient-to-b from-purple-900/20 via-indigo-950/20 to-purple-950/30 backdrop-blur-md hover:border-purple-400/50 hover:shadow-[0_10px_30px_rgba(168,85,247,0.15)] transition-all duration-300"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-white text-lg leading-snug">{proj.title}</h3>
                      <a 
                        href={proj.link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-purple-400 hover:text-white transition p-1"
                        title="View Project"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">{proj.description}</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex flex-wrap gap-2">
                      {proj.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-[10px] bg-purple-500/15 text-purple-200 border border-purple-500/30 px-2.5 py-1 rounded-md font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full text-xs font-semibold text-white bg-purple-600/80 hover:bg-purple-600 py-2.5 rounded-xl transition shadow-lg shadow-purple-600/20"
                    >
                      Visit Project <ExternalLink size={14} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* زر عرض المزيد / إخفاء */}
          {allProjects.length > 3 && (
            <div className="flex justify-center pt-4">
              <button
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 hover:bg-purple-500/20 hover:border-purple-400 text-sm font-semibold transition-all shadow-lg shadow-purple-500/10"
              >
                {showAllProjects ? (
                  <>Show Less <ChevronUp size={16} /></>
                ) : (
                  <>Show More Projects ({allProjects.length - 3} more) <ChevronDown size={16} /></>
                )}
              </button>
            </div>
          )}
        </section>

        {/* 4. TO-DO LIST SECTION (المطور مع Subtasks والتقدم التفاعلي) */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <User className="text-pink-400" size={24} />
            <h2 className="text-2xl md:text-3xl font-bold">Interactive Task Manager</h2>
          </div>

          <div className="glass-card p-6 md:p-8 rounded-2xl space-y-6 border border-purple-500/20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-gray-300 font-medium">Portfolio Goals & Milestones</p>
                <p className="text-xs text-gray-500 mt-0.5">Interactive React state widget with sub-task tracking & progress metrics.</p>
              </div>

              {/* شريط التقدم الكلي */}
              <div className="w-full md:w-48 space-y-1.5">
                <div className="flex justify-between text-xs text-purple-300 font-semibold">
                  <span>Overall Progress</span>
                  <span>{calculateTotalProgress()}%</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 rounded-full"
                    animate={{ width: `${calculateTotalProgress()}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            </div>

            {/* نموذج إضافة مهمة رئيسية */}
            <form onSubmit={addTask} className="flex gap-3">
              <input
                type="text"
                placeholder="Add a new main milestone..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 text-white placeholder-gray-500 transition"
              />
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 transition shadow-lg shadow-purple-600/30 shrink-0"
              >
                <Plus size={18} /> Add Goal
              </button>
            </form>

            {/* قائمة المهام والمهام الفرعية */}
            <div className="space-y-4">
              {tasks.length === 0 ? (
                <p className="text-center text-xs text-gray-500 py-4">No goals remaining 🎉</p>
              ) : (
                tasks.map(task => {
                  const completedSubs = task.subtasks.filter(st => st.completed).length;
                  const taskProgress = task.subtasks.length > 0 
                    ? Math.round((completedSubs / task.subtasks.length) * 100) 
                    : (task.completed ? 100 : 0);

                  return (
                    <div 
                      key={task.id}
                      className="p-5 rounded-2xl border border-white/10 bg-white/5 space-y-4 hover:border-purple-500/30 transition"
                    >
                      {/* رأس المهمة الرئيسية */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 flex-1">
                          <span className="font-semibold text-white text-base">{task.text}</span>
                        </div>

                        {/* نسبة المهمة الرئيسية وشريطها */}
                        <div className="flex items-center gap-4">
                          {task.subtasks.length > 0 && (
                            <span className="text-xs text-purple-300 font-medium bg-purple-500/20 px-2.5 py-1 rounded-full border border-purple-500/30">
                              {taskProgress}%
                            </span>
                          )}
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="text-gray-500 hover:text-red-400 transition p-1 rounded-lg hover:bg-red-500/10"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>

                      {/* قائمة المهام الفرعية (Subtasks List) */}
                      {task.subtasks.length > 0 && (
                        <div className="pl-4 space-y-2 border-l-2 border-purple-500/30 ml-2">
                          {task.subtasks.map(st => (
                            <div 
                              key={st.id}
                              className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 text-xs border border-white/5"
                            >
                              <div 
                                onClick={() => toggleSubtask(task.id, st.id)}
                                className="flex items-center gap-2.5 cursor-pointer flex-1"
                              >
                                <CheckCircle2 
                                  size={16} 
                                  className={st.completed ? "text-emerald-400" : "text-gray-500"} 
                                />
                                <span className={st.completed ? "line-through text-gray-500" : "text-gray-200"}>
                                  {st.text}
                                </span>
                              </div>
                              <button 
                                onClick={() => deleteSubtask(task.id, st.id)}
                                className="text-gray-500 hover:text-red-400 p-1"
                              >
                                <X size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* حقل إضافة Subtask لكل هدف */}
                      <form onSubmit={(e) => addSubtask(task.id, e)} className="flex gap-2 pl-2">
                        <input
                          type="text"
                          placeholder="+ Add a sub-task..."
                          value={newSubtasks[task.id] || ''}
                          onChange={(e) => setNewSubtasks({ ...newSubtasks, [task.id]: e.target.value })}
                          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-purple-500 text-white placeholder-gray-500"
                        />
                        <button
                          type="submit"
                          className="bg-purple-600/60 hover:bg-purple-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition"
                        >
                          Add
                        </button>
                      </form>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-24 text-center text-xs text-gray-500 py-6 border-t border-white/5">
        © {new Date().getFullYear()} Joury Alkhuzaim. All rights reserved.
      </footer>
    </div>
  );
}