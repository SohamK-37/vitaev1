import React from 'react';
import { motion } from 'motion/react';
import { Target, TrendingUp, Heart, Layers } from 'lucide-react';

export default function WhyItMatters() {
  return (
    <div className="py-24 max-w-4xl mx-auto px-6 space-y-16">
      
      <div className="text-center mb-16">
        <h1 className="display-headline mb-4">Why It Matters</h1>
        <p className="body-text text-lg">Understanding the core necessity of career counseling in today's dynamic world.</p>
      </div>

      <motion.article 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel p-8 rounded-3xl"
      >
        <h2 className="section-title text-accent-secondary">Why is career counselling important?</h2>
        <p className="body-text mb-8 text-lg">
          Career counselling provides better understanding and clarity about the career. It saves a lot of time, money and avoids frustration caused due to career indecisiveness. A career counselor not only helps the student to find out the most suitable career option but also provide a detailed execution plan.
        </p>

        <div className="space-y-6">
          <div className="flex gap-4 items-start">
            <Target className="text-accent-primary mt-1 shrink-0" size={24} />
            <div>
              <h3 className="font-bold text-text-primary text-xl mb-1">Informed career decisions</h3>
              <p className="body-text">Career counselling helps to make informed career decisions backed by structural analytics and profiling.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <TrendingUp className="text-accent-primary mt-1 shrink-0" size={24} />
            <div>
              <h3 className="font-bold text-text-primary text-xl mb-1">Clear Education and Career Road Map</h3>
              <p className="body-text">Students will get a clear educational and career road map. Early-stage career counselling always gives more time for execution.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <Heart className="text-accent-primary mt-1 shrink-0" size={24} />
            <div>
              <h3 className="font-bold text-text-primary text-xl mb-1">Career Satisfaction</h3>
              <p className="body-text">Think about pursuing a career that you love to do. A career counselor explores your interest areas, personality, and abilities to find the most suitable option for you.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <Layers className="text-accent-primary mt-1 shrink-0" size={24} />
            <div>
              <h3 className="font-bold text-text-primary text-xl mb-1">Career Opportunities</h3>
              <p className="body-text">Today a lot of career opportunities and new-age career options are available. Trained career counselors systematically guide students to navigate the latest trends and industries such as data science, AI, or digital marketing.</p>
            </div>
          </div>
        </div>
      </motion.article>

      <motion.article 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel p-8 rounded-3xl"
      >
        <h2 className="section-title text-accent-secondary">Why Online career counselling?</h2>
        <p className="body-text mb-6">
          Online career counselling is the need of the hour. With more than 260 million students, India consists of the majority of the youth population. Nowadays many students are confused about their career paths. We at Vitae Careers often realize that their problems can be addressed with appropriate online career counselling or face to face career counselling. 
        </p>

        <h3 className="subsection-title mt-10 mb-4">How online career counselling can help?</h3>
        <p className="body-text mb-6">
          Whether you are in Delhi, Mumbai, Chennai, or Hyderabad, you can find career counselling near your location. Our expert career counselor can help you solve your confusion. Vitae Careers offers online career counselling based on statistical methodology. Online career counselling empowers students with latest career updates and a career roadmap for the future. 
        </p>
        
        <h3 className="subsection-title mt-10 mb-4">Stages for online career counselling:</h3>
        <ul className="list-disc pl-6 space-y-3 body-text mb-6 text-text-secondary">
            <li><strong>5th class:</strong> finding out your multiple intelligence, aptitude and learning style</li>
            <li><strong>10th class:</strong> finding out best subject streams and most suitable career path</li>
            <li><strong>12th students:</strong> finding out the best career option after 12th and education road map</li>
            <li><strong>Graduates:</strong> finding out the best career option after graduation with higher studies education road map.</li>
            <li><strong>Professionals:</strong> for early and mid-career shift planning.</li>
        </ul>

        <h3 className="subsection-title mt-10 mb-4">For working professionals</h3>
        <p className="body-text">
          According to survey data, 40% of the working professionals are not satisfied with their jobs. A large portion is planning to switch their careers, mostly because of a mismatch with career interests. Online career counselling can bridge this gap and help working professionals find their best next move with a detailed execution plan for the next 10 years.
        </p>
      </motion.article>

    </div>
  );
}
