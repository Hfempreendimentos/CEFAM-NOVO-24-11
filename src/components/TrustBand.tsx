import React from 'react';
import { Calendar, Award, Users, BookOpen } from 'lucide-react';

const TrustBand = () => {
  const trustItems = [
    {
      icon: Calendar,
      text: "34 anos de história"
    },
    {
      icon: BookOpen,
      text: "Sistema COC"
    },
    {
      icon: Award,
      text: "Educação reconhecida"
    },
    {
      icon: Users,
      text: "Famílias satisfeitas"
    }
  ];

  return (
    <section className="bg-gradient-to-r from-amber-50 to-yellow-50 py-8 border-t border-b border-amber-100 sm:py-8 py-4 sm:mt-0 -mt-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="flex-shrink-0 w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <item.icon className="w-5 h-5 text-amber-600" />
              </div>
              <span className="font-medium text-gray-800 text-sm md:text-base">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBand;