import React, { useState } from 'react';
import { Target, Eye, Heart, Users, Award, TrendingUp, Zap, Code, Globe, Shield, Sparkles, ArrowRight, CheckCircle2, Star, Briefcase, GraduationCap, Calendar, MapPin, Phone, Rocket, Lightbulb, Trophy } from 'lucide-react';

const AboutPage = () => {
  const [activeTab, setActiveTab] = useState('all');

  const stats = [
    { icon: Briefcase, value: '150+', label: 'Projects Completed', color: 'from-blue-500 to-cyan-500' },
    { icon: Users, value: '50+', label: 'Team Members', color: 'from-purple-500 to-pink-500' },
    { icon: Globe, value: '25+', label: 'Countries Served', color: 'from-orange-500 to-red-500' },
    { icon: Award, value: '15+', label: 'Industry Awards', color: 'from-green-500 to-emerald-500' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every project, delivering solutions that exceed expectations and set new industry standards.',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Embracing cutting-edge technologies and creative thinking to solve complex challenges with innovative solutions.',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50'
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Building trust through transparency, honesty, and ethical practices in all our business relationships.',
      color: 'from-orange-500 to-red-500',
      bgColor: 'from-orange-50 to-red-50'
    },
    {
      icon: Heart,
      title: 'Collaboration',
      description: 'Fostering teamwork and partnerships to create synergies that drive success for our clients and team.',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50'
    }
  ];

  const timeline = [
    {
      year: '2019',
      title: 'Foundation',
      description: 'Mastersolis Infotech was founded with a vision to transform businesses through technology.',
      icon: Sparkles,
      color: 'blue'
    },
    {
      year: '2020',
      title: 'First Major Client',
      description: 'Secured our first enterprise client and delivered a game-changing AI solution.',
      icon: Award,
      color: 'purple'
    },
    {
      year: '2021',
      title: 'Team Expansion',
      description: 'Grew our team to 20+ talented professionals across multiple disciplines.',
      icon: Users,
      color: 'green'
    },
    {
      year: '2022',
      title: 'Global Reach',
      description: 'Expanded services internationally, serving clients across 15+ countries.',
      icon: Globe,
      color: 'orange'
    },
    {
      year: '2023',
      title: 'Industry Recognition',
      description: 'Received multiple awards for innovation and excellence in tech solutions.',
      icon: Star,
      color: 'pink'
    },
    {
      year: '2024',
      title: 'AI Revolution',
      description: 'Launched advanced AI-powered solutions, leading the next wave of innovation.',
      icon: Zap,
      color: 'cyan'
    }
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO & Founder',
      department: 'Leadership',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      bio: 'Visionary leader with 15+ years in tech industry, passionate about AI and innovation.',
      achievement: 'Led 100+ successful projects'
    },
    {
      name: 'Priya Sharma',
      role: 'CTO',
      department: 'Leadership',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      bio: 'Technology expert specializing in scalable architecture and cloud solutions.',
      achievement: 'AWS Certified Solutions Architect'
    },
    {
      name: 'Arjun Patel',
      role: 'Head of AI/ML',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      bio: 'AI researcher with PhD from MIT, leading our machine learning initiatives.',
      achievement: 'Published 20+ research papers'
    },
    {
      name: 'Sneha Reddy',
      role: 'Lead UX Designer',
      department: 'Design',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      bio: 'Award-winning designer creating intuitive and beautiful user experiences.',
      achievement: 'Winner of 5 Design Awards'
    },
    {
      name: 'Vikram Singh',
      role: 'Senior Full Stack Developer',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
      bio: 'Full-stack expert with passion for clean code and scalable systems.',
      achievement: 'Contributed to 50+ projects'
    },
    {
      name: 'Anita Desai',
      role: 'Product Manager',
      department: 'Product',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
      bio: 'Strategic thinker transforming ideas into successful products.',
      achievement: 'Launched 15+ successful products'
    },
    {
      name: 'Rahul Mehta',
      role: 'DevOps Engineer',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
      bio: 'Infrastructure specialist ensuring reliable and efficient deployments.',
      achievement: '99.9% uptime maintained'
    },
    {
      name: 'Kavya Iyer',
      role: 'Marketing Director',
      department: 'Marketing',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
      bio: 'Creative marketer building brands and driving growth strategies.',
      achievement: 'Generated 200% ROI growth'
    }
  ];

  const certifications = [
    { name: 'ISO 9001:2015', description: 'Quality Management', icon: Award },
    { name: 'ISO 27001', description: 'Information Security', icon: Shield },
    { name: 'AWS Advanced Partner', description: 'Cloud Services', icon: Globe },
    { name: 'Microsoft Gold Partner', description: 'Technology Solutions', icon: Star }
  ];

  const companyGoals = [
    {
      icon: Rocket,
      title: 'Innovation First',
      description: 'Continuously push boundaries with cutting-edge AI and emerging technologies',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Trophy,
      title: 'Client Success',
      description: 'Deliver solutions that drive measurable business impact and ROI',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Lightbulb,
      title: 'Thought Leadership',
      description: 'Shape the future of technology through research and industry contributions',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Globe,
      title: 'Global Expansion',
      description: 'Expand our reach to serve businesses across 50+ countries by 2026',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const departments = ['all', 'Leadership', 'Engineering', 'Design', 'Product', 'Marketing'];

  const filteredTeam = activeTab === 'all' ? team : team.filter(member => member.department === activeTab);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-5 h-5 text-cyan-500" />
            <span className="text-sm font-bold text-blue-700 uppercase tracking-wider">About Us</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            Transforming Ideas Into
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500">
              Digital Excellence
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
            We are a team of passionate innovators, dedicated to crafting cutting-edge technology solutions that drive business transformation and create lasting impact.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 group hover:-translate-y-3 border-2 border-gray-100">
              <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-5xl font-black text-gray-900 mb-3">{stat.value}</div>
              <div className="text-gray-600 font-semibold text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission, Vision, Values */}
      <div className="max-w-7xl mx-auto px-4 py-32">
        <div className="grid md:grid-cols-2 gap-10 mb-20">
          {/* Mission */}
          <div className="group bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-10 border-2 border-blue-200 hover:border-blue-400 transition-all hover:shadow-2xl hover:-translate-y-2">
            <div className="flex items-center gap-5 mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-black text-gray-900">Our Mission</h2>
            </div>
            <p className="text-gray-700 text-xl leading-relaxed">
              To empower businesses worldwide with innovative technology solutions that drive growth, efficiency, and digital transformation. We are committed to delivering excellence through cutting-edge AI, robust software development, and strategic consulting services.
            </p>
          </div>

          {/* Vision */}
          <div className="group bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-10 border-2 border-purple-200 hover:border-purple-400 transition-all hover:shadow-2xl hover:-translate-y-2">
            <div className="flex items-center gap-5 mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                <Eye className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-black text-gray-900">Our Vision</h2>
            </div>
            <p className="text-gray-700 text-xl leading-relaxed">
              To be the global leader in technology innovation, recognized for our ability to transform complex challenges into elegant solutions. We envision a future where every business, regardless of size, has access to world-class technology that propels them forward.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-100 to-purple-100 px-6 py-3 rounded-full mb-6">
              <Heart className="w-6 h-6 text-purple-600" />
              <span className="text-purple-600 font-bold uppercase tracking-wider">Core Values</span>
            </div>
            <h2 className="text-6xl font-black text-gray-900 mb-6">What Drives Us</h2>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our values are the foundation of everything we do, guiding our decisions and shaping our culture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-blue-300 transition-all hover:shadow-2xl hover:-translate-y-3">
                <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg`}>
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-700 leading-relaxed text-lg">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="bg-white py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-100 to-purple-100 px-6 py-3 rounded-full mb-6">
              <Calendar className="w-6 h-6 text-blue-600" />
              <span className="text-blue-600 font-bold uppercase tracking-wider">Our Journey</span>
            </div>
            <h2 className="text-6xl font-black text-gray-900 mb-6">Growth Timeline</h2>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From humble beginnings to industry leadership - our story of innovation and growth.
            </p>
          </div>

          {/* Horizontal Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300" />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {timeline.map((item, index) => (
                <div key={index} className="relative">
                  {/* Content */}
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-3 border-2 border-gray-100 h-full">
                    {/* Center Icon */}
                    <div className="flex justify-center mb-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl border-4 border-white">
                        <item.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    <div className="text-center">
                      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 ${
                        index % 2 === 0 ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                      }`}>
                        <span className="font-black text-lg">{item.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Company Goals Section */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-100 to-purple-100 px-6 py-3 rounded-full mb-6">
              <Target className="w-6 h-6 text-blue-600" />
              <span className="text-blue-600 font-bold uppercase tracking-wider">Our Goals</span>
            </div>
            <h2 className="text-6xl font-black text-gray-900 mb-6">Strategic Objectives</h2>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our commitment to excellence drives us towards ambitious goals that shape the future of technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyGoals.map((goal, index) => (
              <div key={index} className="group bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-blue-300 transition-all hover:shadow-2xl hover:-translate-y-3">
                <div className={`w-16 h-16 bg-gradient-to-br ${goal.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg`}>
                  <goal.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{goal.title}</h3>
                <p className="text-gray-700 leading-relaxed text-lg">{goal.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-4 py-32">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-100 to-purple-100 px-6 py-3 rounded-full mb-6">
            <Users className="w-6 h-6 text-blue-600" />
            <span className="text-blue-600 font-bold uppercase tracking-wider">Meet Our Team</span>
          </div>
          <h2 className="text-6xl font-black text-gray-900 mb-6">The Minds Behind Innovation</h2>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
            Our diverse team of experts brings together creativity, technical excellence, and passion for innovation.
          </p>

          {/* Department Filters */}
          <div className="flex flex-wrap justify-center gap-4">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setActiveTab(dept)}
                className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all ${
                  activeTab === dept
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-lg hover:scale-105 border-2 border-gray-200'
                }`}
              >
                {dept.charAt(0).toUpperCase() + dept.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredTeam.map((member, index) => (
            <div key={index} className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-2 border-gray-100 hover:border-blue-300">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Achievement Badge */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Trophy className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500 font-semibold uppercase mb-1">Achievement</p>
                        <p className="text-sm text-gray-900 font-bold leading-tight">{member.achievement}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <span className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
                    {member.department}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">{member.name}</h3>
                <p className="text-purple-600 font-bold mb-4 text-lg">{member.role}</p>
                <p className="text-gray-600 leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;