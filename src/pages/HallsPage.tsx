import { Link } from 'react-router-dom';

export function HallsPage() {
  // Simulacija podataka (kasnije ćemo ovo zameniti sa DB podacima)
  const halls = [
    { id: '1', name: 'Sportska hala Spens', location: 'Novi Sad', capacity: 5000 },
    { id: '2', name: 'Štark Arena', location: 'Beograd', capacity: 18000 },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Sportske hale</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {halls.map((hall) => (
          <div key={hall.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">{hall.name}</h2>
              <p className="text-gray-500 mb-4">{hall.location}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Kapacitet: {hall.capacity}</span>
                <Link 
                  to={`/halls/${hall.id}`} 
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
                >
                  Detalji
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}