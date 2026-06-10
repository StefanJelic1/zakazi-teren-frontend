import { useParams, Link } from 'react-router-dom';

export function HallsDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Dugme za nazad */}
      <Link to="/halls" className="text-blue-600 flex items-center mb-6 hover:underline">
        ← Nazad na listu hala
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Glavne informacije */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Hala #{id}</h1>
          <p className="text-gray-600 leading-relaxed mb-6">
            Ovo je detaljan opis sportske hale. Ovde korisnik može videti sve specifikacije, 
            dostupne termine, kao i pravila korišćenja terena.
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-50 p-4 rounded-lg font-medium">Tip terena: Parket</div>
            <div className="bg-gray-50 p-4 rounded-lg font-medium">Klima: Da</div>
          </div>
        </div>

        {/* Sidebar za akciju */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 h-fit sticky top-24">
          <h3 className="text-lg font-bold mb-4">Rezervišite termin</h3>
          <p className="text-gray-500 text-sm mb-6">Izaberite datum i vreme koje vam odgovara.</p>
          
          {/* Navigacioni Link ka terminima */}
          <Link 
            to={`/halls/${id}/terms`} 
            className="block text-center w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-colors"
          >
            Prikaži slobodne termine
          </Link>
        </div>
      </div>
    </div>
  );
}