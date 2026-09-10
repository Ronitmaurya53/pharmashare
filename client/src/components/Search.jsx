import React, { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FiSearch } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import { DisplayPriceInRupees } from '../utils/DisplayPriceInRupees';

const Search = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchText, setSearchText] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    
    const searchContainerRef = useRef(null);

    // URL se query nikal kar input me set karna
    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const query = queryParams.get("q") || queryParams.get("search") || "";
        if(!showDropdown) {
            setSearchText(query);
        }
    }, [location.search]);

    // Outside click handle karne ke liye (Taki dabba bahar click karne pe band ho jaye)
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Live search fetch karna jab user type kare
    useEffect(() => {
        const fetchLiveSearch = async () => {
            if (!searchText.trim()) {
                setSearchResults([]);
                return;
            }
            try {
                setLoading(true);
                const response = await Axios({
                    ...SummaryApi.searchProduct,
                    data: { search: searchText, page: 1 }
                });
                if (response.data.success) {
                    setSearchResults(response.data.data);
                }
            } catch (error) {
                console.error("Live search error:", error);
            } finally {
                setLoading(false);
            }
        };

        // Debouncing: User ke type karne ke 300ms baad API call hogi (Performance ke liye best)
        const delaySearch = setTimeout(() => {
            fetchLiveSearch();
        }, 300);

        return () => clearTimeout(delaySearch);
    }, [searchText]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchText.trim()) {
            setShowDropdown(false);
            navigate(`/search?q=${searchText.trim()}`);
        }
    };

    const handleClear = () => {
        setSearchText("");
        setSearchResults([]);
        setShowDropdown(false);
        navigate("/");
    };

    return (
        // MAIN WRAPPER - ispe 'relative' zaroori hai dropdown ko rokne ke liye
        <div ref={searchContainerRef} className="relative w-full max-w-2xl mx-auto">
            
            {/* SEARCH INPUT BOX */}
            <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full h-11 md:h-12 rounded-full overflow-hidden border-2 bg-slate-50 border-slate-200 focus-within:bg-white focus-within:border-purple-500 focus-within:shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all duration-300">
                
                <div className="flex items-center justify-center pl-4 pr-2 text-slate-400">
                    <FiSearch size={20} />
                </div>

                <input
                    type="text"
                    value={searchText}
                    onChange={(e) => {
                        setSearchText(e.target.value);
                        setShowDropdown(true);
                    }}
                    onFocus={() => {
                        if(searchText.trim()) setShowDropdown(true);
                    }}
                    placeholder="Search for medicines, health products..."
                    className="w-full h-full bg-transparent outline-none text-slate-700 font-medium placeholder:text-slate-400 placeholder:font-normal px-2"
                />

                {searchText && (
                    <button type="button" onClick={handleClear} className="p-2 mr-1 text-slate-400 hover:text-rose-500 transition-colors">
                        <IoClose size={20} />
                    </button>
                )}

                <button type="submit" className="h-full px-5 md:px-8 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold transition-all duration-300">
                    Search
                </button>
            </form>

            {/* LIVE SEARCH DROPDOWN (Safed Dabba) - FIXED CLASSES */}
            {showDropdown && searchText.trim() && (
                <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] z-50 border border-slate-100 overflow-hidden flex flex-col">
                    
                    {/* Yaha par max-height aur overflow-y-auto lagaya hai jisse screen nahi fategi */}
                    <div className="max-h-[60vh] overflow-y-auto p-4 scrollbarCustom">
                        
                        {loading ? (
                            <div className="flex justify-center py-8">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                            </div>
                        ) : searchResults.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {searchResults.map((product) => (
                                    <Link 
                                        to={`/product/${product._id}`} 
                                        key={product._id}
                                        onClick={() => setShowDropdown(false)}
                                        className="flex flex-col p-2 border border-slate-100 rounded-xl hover:border-purple-300 hover:shadow-md transition-all group bg-white"
                                    >
                                        <div className="h-28 w-full bg-slate-50 rounded-lg mb-2 overflow-hidden flex items-center justify-center p-2">
                                            <img 
                                                src={product.image[0]} 
                                                alt={product.name} 
                                                className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300" 
                                            />
                                        </div>
                                        <p className="text-sm font-semibold text-slate-800 line-clamp-2 leading-tight mb-1">{product.name}</p>
                                        <div className="mt-auto flex items-center justify-between">
                                            <span className="font-bold text-slate-900">{DisplayPriceInRupees(product.price)}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="py-8 text-center text-slate-500 font-medium">
                                No products found for "{searchText}"
                            </div>
                        )}
                    </div>
                    
                    {/* View All Results Button */}
                    {searchResults.length > 0 && (
                        <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                            <button 
                                onClick={handleSearchSubmit}
                                className="text-purple-600 font-semibold text-sm hover:text-purple-800 transition-colors"
                            >
                                View all {searchResults.length} results
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Search;