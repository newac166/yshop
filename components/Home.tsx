import React from 'react';

// --- MOCKED IMPORTS ---
// In a real Next.js project, use 'import Link from 'next/link';'
// and install/import icons from 'lucide-react' (e.g., ShoppingBag, Zap).

const Link = ({ href, children, className }) => <a href={href} className={className}>{children}</a>;
const ShoppingBag = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>;
const Zap = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>;

// --- PRODUCT CARD COMPONENT (Clean Design) ---
const SimpleProductCard = ({ title, category, price, imageText }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition duration-300">
        <img 
            src={`https://placehold.co/400x300/e2e8f0/334155?text=${imageText}`} 
            alt={title} 
            className="w-full h-48 object-cover"
        />
        <div className="p-5">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
            <p className="text-sm text-gray-500 mb-3">{category}</p>
            <div className="flex justify-between items-center">
                <span className="text-2xl font-semibold text-indigo-600">${price}</span>
                <button className="p-2 rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition duration-200">
                    <ShoppingBag size={20} />
                </button>
            </div>
        </div>
    </div>
);


// --- MAIN HOMEPAGE CONTENT COMPONENT ---
const Home = () => {
    
    // Mock data
    const products = [
        { title: "Aurora Headset", category: "Audio", price: "199", imageText: "HEADSET" },
        { title: "Minimalist Desk", category: "Furniture", price: "450", imageText: "DESK" },
        { title: "Smart Thermostat", category: "Smart Home", price: "120", imageText: "THERMOSTAT" },
        { title: "Leather Wallet", category: "Accessories", price: "55", imageText: "WALLET" },
    ];

    return (
        <div className=" min-h-screen font-sans antialiased text-gray-800">
            
            {/* 1. Simple Hero Section */}
            <section className="py-20 md:py-32 bg-[url('https://w0.peakpx.com/wallpaper/14/227/HD-wallpaper-perks-of-using-online-supermarket-shopping-all-perfect-stories-grocery-store.jpg')] text-white border-b-4 border-indigo-500">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
                        Welcome to <span className="text-indigo-400">YShop</span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                        Your destination for curated, high-quality products. Simple shopping, exceptional results.
                    </p>
                    <Link href="#" className="inline-block px-8 py-3 text-lg font-semibold rounded-full bg-indigo-500 hover:bg-indigo-600 transition duration-300 shadow-xl">
                        Shop All Collections
                    </Link>
                </div>
            </section>

            {/* 2. Featured Products Section (Grid) */}
            <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold text-center mb-12">Featured Products</h2>
                
                {/* Responsive Grid */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map((product, index) => (
                        <SimpleProductCard key={index} {...product} />
                    ))}
                </div>
            </section>

            {/* 3. Simple CTA Banner */}
            <section className="bg-indigo-500 py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <div className="mb-6 md:mb-0">
                        <h3 className="text-3xl font-bold text-white flex items-center justify-center md:justify-start">
                            <Zap className="h-8 w-8 mr-3 text-yellow-300" />
                            Flash Sale Ends Soon!
                        </h3>
                        <p className="text-lg text-indigo-100 mt-1">Get up to 40% off select items this week.</p>
                    </div>
                    <Link href="#" className="inline-block px-6 py-3 text-lg font-semibold rounded-lg bg-white text-indigo-600 hover:bg-gray-100 transition duration-300 shadow-lg">
                        Browse Deals
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default Home;