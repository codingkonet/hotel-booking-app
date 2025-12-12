import { useState } from "react";

const mockHotels = [
  {
    id: 1,
    name: "Ocean View Resort",
    city: "Agadir",
    price: 120,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 2,
    name: "Rabat City Hotel",
    city: "Rabat",
    price: 90,
    rating: 4.2,
    image:
      "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 3,
    name: "Marrakech Palace",
    city: "Marrakech",
    price: 150,
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

export default function HotelsPage() {
  const [city, setCity] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  const filteredHotels = mockHotels.filter((hotel) =>
    city ? hotel.city.toLowerCase().includes(city.toLowerCase()) : true
  );

  const handleBook = (hotelName: string) => {
    alert(
      `Booking requested for ${hotelName} from ${checkIn || "N/A"} to ${
        checkOut || "N/A"
      } for ${guests} guest(s).`
    );
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-4 py-10">
      <section>
        <h1 className="text-3xl font-bold tracking-tight">
          Find your perfect stay
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Search hotels by city, select dates, and send a booking request.
        </p>
      </section>

      <section className="grid gap-4 rounded-xl bg-slate-900/60 p-4 shadow-lg sm:grid-cols-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-300">
            City
          </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Marrakech"
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none ring-offset-0 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300">
            Check-in
          </label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300">
            Check-out
          </label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300">
            Guests
          </label>
          <input
            type="number"
            min={1}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </section>

      <section className="grid gap-6 pb-10 sm:grid-cols-2">
        {filteredHotels.map((hotel) => (
          <article
            key={hotel.id}
            className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70 shadow-lg"
          >
            <img
              src={hotel.image}
              alt={hotel.name}
              className="h-44 w-full object-cover"
            />
            <div className="space-y-2 p-4">
              <h2 className="text-lg font-semibold">{hotel.name}</h2>
              <p className="text-sm text-slate-300">{hotel.city}</p>
              <p className="text-sm">
                <span className="font-semibold">{hotel.price} €</span> / night
              </p>
              <p className="text-sm text-amber-400">★ {hotel.rating}</p>
              <button
                onClick={() => handleBook(hotel.name)}
                className="mt-2 w-full rounded-md bg-indigo-500 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-600"
              >
                Book now
              </button>
            </div>
          </article>
        ))}

        {filteredHotels.length === 0 && (
          <p className="text-sm text-slate-400">
            No hotels found for this city. Try another destination.
          </p>
        )}
      </section>
    </main>
  );
}
