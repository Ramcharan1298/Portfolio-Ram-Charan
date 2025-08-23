import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

const AboutSection = () => {
  const timelineData = [
    {
      year: "2022",
      title: "Started Learning Web Development",
      description: "Began my journey with HTML, CSS, Bootstrap and JavaScript fundamentals"
    },
    {
      year: "2023-2024",
      title: "Mastered React & Tailwind CSS",
      description: "Deep-dived into React.js and started building frontend responsive web-applications with Tailwind CSS"
    },
    {
      year: "Present",
      title: "MERN Stack Developer",
      description: "Building complex web applications with MongoDB, Express.js, React.js, and Node.js"
    }
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-8"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="glassmorphism card-glow p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Hello! I'm a MERN Stack Developer</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  As a passionate fresher in the world of web development, I've dedicated myself to mastering 
                  the MERN stack and creating meaningful digital experiences. My journey began with curiosity 
                  and has evolved into a deep passion for crafting scalable, user-friendly applications.
                </p>
                <p>
                  I specialize in building modern web applications using React.js for dynamic frontends, 
                  Node.js and Express.js for robust backends, and MongoDB for efficient data management. 
                  I'm particularly excited about creating responsive designs with Tailwind CSS and 
                  implementing smooth user interactions.
                </p>
                <p>
                  <strong className="text-neon-cyan">Career Goal:</strong> I'm eager to contribute my skills 
                  to real-world projects and grow as a developer while making a positive impact through 
                  technology. I believe in continuous learning and staying updated with the latest industry trends.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Timeline Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-8 text-center lg:text-left">
              My Learning <span className="gradient-text">Journey</span>
            </h3>
            <div className="space-y-6 relative">
              {timelineData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative pl-0 md:pl-8 flex flex-col items-center md:items-start text-center md:text-left"
                >
                  {/* Timeline Line */}
                  <div className="absolute top-0 h-full w-px bg-gradient-to-b from-neon-purple to-neon-cyan left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0"></div>
                  
                  {/* Timeline Dot */}
                  <motion.div
                    className="absolute top-2 w-3 h-3 bg-neon-cyan rounded-full transform -translate-x-1/2 left-1/2 md:left-0 md:translate-x-0"
                    whileHover={{ scale: 1.5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-full h-full bg-neon-cyan rounded-full animate-glow-pulse"></div>
                  </motion.div>

                  {/* Content */}
                  <Card className="glassmorphism ml-0 md:ml-4 p-4 hover:card-glow transition-all duration-300 w-full max-w-sm mx-auto">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-3 mb-2">
                      <span className="text-sm font-bold text-neon-cyan bg-neon-cyan/10 px-2 py-1 rounded">
                        {item.year}
                      </span>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
