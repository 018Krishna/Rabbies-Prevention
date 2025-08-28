// src/pages/AwarenessHubPage.jsx
import { awarenessArticles } from '../data/mockData';
import { BookText } from 'lucide-react';

const AwarenessHubPage = () => {
  return (
    <div className="grow container mx-auto p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Awareness Hub</h1>
      <div className="max-w-4xl mx-auto">
        <div className="space-y-6">
          {awarenessArticles.map((article) => (
            <div key={article.id} className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="shrink-0">
                <BookText className="h-8 w-8 text-blue-500" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{article.title}</h2>
                <p className="text-gray-600 mt-1">{article.excerpt}</p>
                <a href="#" className="text-blue-600 hover:underline mt-2 inline-block">Read More &rarr;</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AwarenessHubPage;