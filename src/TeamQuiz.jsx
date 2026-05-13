import { useState } from "react";
import streetview1 from "./assets/streetview-1.jpg";
import streetview2 from "./assets/streetview-2.jpg";
import streetview3 from "./assets/streetview-3.jpg";
import streetview4 from "./assets/streetview-4.jpg";
import streetview5 from "./assets/streetview-5.jpg";
import streetview6 from "./assets/streetview-6.jpg";

const streetViewImages = {
    1: streetview1,
    2: streetview2,
    3: streetview3,
    4: streetview4,
    5: streetview5,
    6: streetview6,
};

const TeamQuiz = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);

    const ChevronLeft = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg>;
    const ChevronRight = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>;
    const Home = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;

    const slides = [
        {
            type: 'title',
            content: (
                <div className="text-center">
                    <h1 className="text-6xl font-bold mb-6 text-purple-600">Core Team Quiz! 🌍</h1>
                    <p className="text-2xl text-gray-700">5 rounds + tie-breaker</p>
                </div>
            )
        },

        // ROUND 1: STREET VIEW
        {
            type: 'title',
            content: (
                <div className="text-center">
                    <h2 className="text-5xl font-bold mb-8 text-blue-600">Round 1: Where in the World? 🗺️</h2>
                    <p className="text-2xl text-gray-700">Guess the country from the photo</p>
                    <p className="text-xl text-gray-600 mt-4">All multiple choice — pick A, B, C or D</p>
                </div>
            )
        },
        { type: 'streetview', questionNum: 1, answer: 'Vietnam', location: 'Ho Chi Minh City', options: ['A) Thailand', 'B) Vietnam', 'C) Philippines', 'D) Singapore'] },
        { type: 'streetview', questionNum: 2, answer: 'Mexico', location: 'Guanajuato', options: ['A) Spain', 'B) Colombia', 'C) Peru', 'D) Mexico'] },
        { type: 'streetview', questionNum: 3, answer: 'Norway', location: 'Trollstigen', options: ['A) Norway', 'B) Switzerland', 'C) New Zealand', 'D) Iceland'] },
        { type: 'streetview', questionNum: 4, answer: 'Iceland', location: 'Reykjavík', options: ['A) Greenland', 'B) Iceland', 'C) Norway', 'D) Faroe Islands'] },
        { type: 'streetview', questionNum: 5, answer: 'Morocco', location: 'Chefchaouen (the "Blue City")', options: ['A) Greece', 'B) Spain', 'C) Morocco', 'D) Tunisia'] },
        { type: 'streetview', questionNum: 6, answer: 'Argentina', location: 'Patagonia', options: ['A) Canada', 'B) New Zealand', 'C) Switzerland', 'D) Argentina'] },

        // ROUND 2: FLAGS
        {
            type: 'title',
            content: (
                <div className="text-center">
                    <h2 className="text-5xl font-bold mb-8 text-green-600">Round 2: Flag Frenzy 🚩</h2>
                    <p className="text-2xl text-gray-700">Name the country from its flag</p>
                </div>
            )
        },
        { type: 'flag', flag: '🇮🇳', answer: 'India' },
        { type: 'flag', flag: '🇿🇦', answer: 'South Africa' },
        { type: 'flag', flag: '🇵🇹', answer: 'Portugal', options: ['A) Spain', 'B) Portugal', 'C) Italy', 'D) Mexico'] },
        { type: 'flag', flag: '🇲🇾', answer: 'Malaysia', options: ['A) USA', 'B) Liberia', 'C) Malaysia', 'D) Puerto Rico'] },
        { type: 'flag', flag: '🇳🇵', answer: 'Nepal', options: ['A) Bhutan', 'B) Tibet', 'C) Nepal', 'D) Sri Lanka'] },

        // ROUND 3: YEARS
        {
            type: 'title',
            content: (
                <div className="text-center">
                    <h2 className="text-5xl font-bold mb-8 text-orange-600">Round 3: Guess the Year 📅</h2>
                    <p className="text-2xl text-gray-700">Pick from 4 options</p>
                    <p className="text-xl text-gray-600 mt-4">No Googling! 👀</p>
                </div>
            )
        },
        { type: 'year', event: 'The first iPhone is released', answer: '2007', options: ['A) 2005', 'B) 2006', 'C) 2007', 'D) 2008'], context: 'Steve Jobs unveiled it in January, released in June' },
        { type: 'year', event: 'The Berlin Wall falls', answer: '1989', options: ['A) 1987', 'B) 1988', 'C) 1989', 'D) 1990'], context: 'November 9th to be precise!' },
        { type: 'year', event: 'India gains independence', answer: '1947', options: ['A) 1945', 'B) 1947', 'C) 1949', 'D) 1950'], context: 'August 15th - the partition of British India created India and Pakistan' },
        { type: 'year', event: 'The first humans land on the moon', answer: '1969', options: ['A) 1967', 'B) 1968', 'C) 1969', 'D) 1971'], context: 'Apollo 11 - Neil Armstrong\'s "one small step"' },
        { type: 'year', event: 'The World Wide Web is made public (free for anyone to use)', answer: '1993', options: ['A) 1991', 'B) 1992', 'C) 1993', 'D) 1995'], context: 'CERN released it royalty-free, opening the internet to everyone' },

        // ROUND 4: WHAT CAME FIRST?
        {
            type: 'title',
            content: (
                <div className="text-center">
                    <h2 className="text-5xl font-bold mb-8 text-teal-600">Round 4: What Came First? ⏳</h2>
                    <p className="text-2xl text-gray-700">Two things - which was invented or founded first?</p>
                </div>
            )
        },
        { type: 'cameFirst', optionA: 'The fax machine', optionB: 'The telephone', answer: 'A', answerText: 'The fax machine!', context: 'The fax machine was patented in 1843, the telephone in 1876. The fax is over 30 years older.' },
        { type: 'cameFirst', optionA: 'Nintendo (the company)', optionB: 'The Eiffel Tower', answer: 'A', answerText: 'Nintendo!', context: 'Nintendo was founded in 1889 as a playing-card company. The Eiffel Tower opened the same year, but a few months later.' },
        { type: 'cameFirst', optionA: 'The first chocolate bar', optionB: 'The lightbulb', answer: 'A', answerText: 'The chocolate bar!', context: "Chocolate bar: 1847 (Fry's, in Bristol). Lightbulb: 1879 (Edison). Chocolate beat electric light by 32 years." },
        { type: 'cameFirst', optionA: 'Wikipedia', optionB: 'Google', answer: 'B', answerText: 'Google!', context: 'Google: 1998. Wikipedia: 2001. Google is 3 years older, and Wikipedia was inspired partly by it being easier to find things online.' },
        { type: 'cameFirst', optionA: 'Sliced bread (sold commercially)', optionB: 'Television', answer: 'B', answerText: 'Television!', context: 'TV was demonstrated in 1925. Sliced bread came in 1928 - which is why the saying is "the best thing since sliced bread", not the other way around!' },

        // ROUND 5: ODD ONE OUT
        {
            type: 'title',
            content: (
                <div className="text-center">
                    <h2 className="text-5xl font-bold mb-8 text-purple-600">Round 5: Odd One Out 🔍</h2>
                    <p className="text-2xl text-gray-700">Which one doesn't belong — and why?</p>
                </div>
            )
        },
        { type: 'odd-one-out', items: ['Cobra', 'Python', 'Viper', 'Rattlesnake'], answer: 'Python - it is a constrictor, the others are venomous snakes' },
        { type: 'odd-one-out', items: ['Grapefruit', 'Satsuma', 'Lemon', 'Mango'], answer: 'Mango - it is not a citrus fruit, the others are citrus fruits' },
        { type: 'odd-one-out', items: ['Soho', 'Buckingham Palace', 'Greenwich Village', 'Piccadilly'], answer: 'Greenwich Village - it is in New York, the others are in London' },
        { type: 'odd-one-out', items: ['Ludo', 'Scrabble', 'Monopoly', 'Snakes and Ladders'], answer: 'Scrabble - it does not use dice, the others all use dice' },
        { type: 'odd-one-out', items: ['Copper', 'Iron', 'Tin', 'Neon'], answer: 'Neon - it is a noble gas, the others are common metals' },
        { type: 'odd-one-out', items: ['AC/DC', 'Queen', 'The Rolling Stones', 'The Beatles'], answer: 'AC/DC - they are an Australian band, the others are British bands' },

        // TIE-BREAKER
        {
            type: 'title',
            content: (
                <div className="text-center">
                    <h2 className="text-5xl font-bold mb-8 text-yellow-600">Tie-Breaker! ⚡</h2>
                    <p className="text-2xl text-gray-700">Closest answer wins — over or under doesn't matter</p>
                    <p className="text-xl text-gray-600 mt-4">Just whoever's nearest the real number</p>
                </div>
            )
        },
        { type: 'tiebreaker', question: 'How many languages are spoken in the world today?', answer: '~7,150', context: 'Roughly 7,150 living languages — though about 40% are endangered. Source: Ethnologue.' },

        // END
        {
            type: 'title',
            content: (
                <div className="text-center">
                    <h1 className="text-6xl font-bold mb-6 text-purple-600">Thanks for Playing! 🎊</h1>
                </div>
            )
        }
    ];

    const nextSlide = () => { setShowAnswer(false); setCurrentSlide(prev => Math.min(prev + 1, slides.length - 1)); };
    const prevSlide = () => { setShowAnswer(false); setCurrentSlide(prev => Math.max(prev - 1, 0)); };
    const goHome = () => { setShowAnswer(false); setCurrentSlide(0); };

    const renderOptions = (options, correctAnswer, colorClass) => (
        <div className="grid grid-cols-2 gap-4 mb-6 max-w-2xl w-full">
            {options.map((opt, idx) => {
                const isCorrect = showAnswer && opt.includes(correctAnswer);
                return (
                    <div key={idx} className={`border-4 rounded-lg p-4 text-2xl font-semibold text-center transition ${isCorrect ? 'bg-green-100 border-green-500 text-green-800' : `bg-white border-${colorClass}-300 text-gray-800`}`}>
                        {opt}
                    </div>
                );
            })}
        </div>
    );

    const renderSlide = () => {
        const slide = slides[currentSlide];

        if (slide.type === 'title') {
            return <div className="flex items-center justify-center h-full">{slide.content}</div>;
        }

        if (slide.type === 'streetview') {
            const imageSrc = streetViewImages[slide.questionNum];
            return (
                <div className="flex flex-col items-center justify-center h-full">
                    <h3 className="text-3xl font-bold mb-4 text-blue-700">
                        Question {slide.questionNum} {slide.options && <span className="text-xl text-gray-500">(Multiple Choice)</span>}
                    </h3>
                    {imageSrc ? (
                        <img src={imageSrc} alt={`Location ${slide.questionNum}`} className="max-h-[60vh] max-w-5xl rounded-lg shadow-lg mb-6 object-contain" />
                    ) : (
                        <div className="bg-stone-100 border-4 border-dashed border-stone-400 rounded-lg p-8 mb-4 max-w-3xl text-center">
                            <p className="text-xl text-stone-700 font-semibold mb-2">📷 Insert image here</p>
                            <p className="text-base text-gray-600">Answer: <strong>{slide.answer}</strong></p>
                        </div>
                    )}
                    {slide.options && renderOptions(slide.options, slide.answer, 'blue')}
                    {showAnswer ? (
                        <div className="text-center">
                            <div className="text-4xl font-bold text-green-600 animate-pulse">{slide.answer}</div>
                            {slide.location && <div className="text-xl text-gray-600 italic mt-2">{slide.location}</div>}
                        </div>
                    ) : (
                        <button onClick={() => setShowAnswer(true)} className="px-8 py-4 bg-blue-500 text-white text-xl rounded-lg hover:bg-blue-600 transition">Show Answer</button>
                    )}
                </div>
            );
        }

        if (slide.type === 'flag') {
            return (
                <div className="flex flex-col items-center justify-center h-full">
                    <div className="text-[10rem] mb-2 leading-none">{slide.flag}</div>
                    {slide.options && <p className="text-base text-gray-500 italic mb-4">Multiple Choice</p>}
                    {slide.options && renderOptions(slide.options, slide.answer, 'green')}
                    {showAnswer ? (
                        <div className="text-5xl font-bold text-green-600 animate-pulse">{slide.answer}</div>
                    ) : (
                        <button onClick={() => setShowAnswer(true)} className="px-8 py-4 bg-green-500 text-white text-xl rounded-lg hover:bg-green-600 transition">Show Answer</button>
                    )}
                </div>
            );
        }

        if (slide.type === 'year') {
            return (
                <div className="flex flex-col items-center justify-center h-full px-12">
                    <h3 className="text-5xl font-bold mb-6 text-center max-w-4xl">{slide.event}</h3>
                    <p className="text-2xl text-gray-600 mb-8">What year? 🤔</p>
                    {slide.options && renderOptions(slide.options, slide.answer, 'orange')}
                    {showAnswer ? (
                        <div className="text-center">
                            <div className="text-7xl font-bold text-green-600 animate-pulse mb-4">{slide.answer}</div>
                            <p className="text-xl text-gray-700 max-w-2xl italic">{slide.context}</p>
                        </div>
                    ) : (
                        <button onClick={() => setShowAnswer(true)} className="px-8 py-4 bg-orange-500 text-white text-xl rounded-lg hover:bg-orange-600 transition">Show Answer</button>
                    )}
                </div>
            );
        }

        if (slide.type === 'cameFirst') {
            return (
                <div className="flex flex-col items-center justify-center h-full px-12">
                    <h3 className="text-4xl font-bold mb-10 text-center text-teal-700">Which came first?</h3>
                    <div className="grid grid-cols-2 gap-8 mb-10 max-w-4xl w-full">
                        <div className={`border-4 rounded-lg p-8 text-center transition ${showAnswer && slide.answer === 'A' ? 'bg-green-100 border-green-500' : 'bg-white border-teal-300'}`}>
                            <div className="text-2xl font-bold text-teal-600 mb-2">A</div>
                            <div className="text-2xl font-semibold">{slide.optionA}</div>
                        </div>
                        <div className={`border-4 rounded-lg p-8 text-center transition ${showAnswer && slide.answer === 'B' ? 'bg-green-100 border-green-500' : 'bg-white border-teal-300'}`}>
                            <div className="text-2xl font-bold text-teal-600 mb-2">B</div>
                            <div className="text-2xl font-semibold">{slide.optionB}</div>
                        </div>
                    </div>
                    {showAnswer ? (
                        <div className="text-center">
                            <div className="text-4xl font-bold text-green-600 animate-pulse mb-4">{slide.answerText}</div>
                            <p className="text-lg text-gray-700 max-w-3xl italic">{slide.context}</p>
                        </div>
                    ) : (
                        <button onClick={() => setShowAnswer(true)} className="px-8 py-4 bg-teal-500 text-white text-xl rounded-lg hover:bg-teal-600 transition">Show Answer</button>
                    )}
                </div>
            );
        }

        if (slide.type === 'odd-one-out') {
            return (
                <div className="flex flex-col items-center justify-center h-full">
                    <h3 className="text-4xl font-bold mb-10">Which is the odd one out?</h3>
                    <div className="grid grid-cols-2 gap-6 mb-10 max-w-3xl w-full">
                        {slide.items.map((item, idx) => {
                            const isOdd = showAnswer && slide.answer.startsWith(item);
                            return (
                                <div key={idx} className={`border-4 rounded-lg p-8 text-3xl font-semibold text-center transition ${
                                    isOdd
                                        ? 'bg-red-100 border-red-500 text-red-800'
                                        : showAnswer
                                        ? 'bg-green-50 border-green-300 text-gray-500'
                                        : 'bg-purple-100 border-purple-400 text-gray-800'
                                }`}>
                                    {item}
                                </div>
                            );
                        })}
                    </div>
                    {showAnswer ? (
                        <div className="text-xl font-semibold text-gray-700 text-center max-w-3xl px-6">{slide.answer}</div>
                    ) : (
                        <button onClick={() => setShowAnswer(true)} className="px-8 py-4 bg-purple-500 text-white text-xl rounded-lg hover:bg-purple-600 transition">Show Answer</button>
                    )}
                </div>
            );
        }

        if (slide.type === 'tiebreaker') {
            return (
                <div className="flex flex-col items-center justify-center h-full px-12">
                    <h3 className="text-5xl font-bold mb-12 text-center max-w-4xl">{slide.question}</h3>
                    <p className="text-2xl text-gray-600 mb-8">Closest guess wins! 🏆</p>
                    {showAnswer ? (
                        <div className="text-center">
                            <div className="text-8xl font-bold text-yellow-600 animate-pulse mb-6">{slide.answer}</div>
                            <p className="text-xl text-gray-700 max-w-2xl italic">{slide.context}</p>
                        </div>
                    ) : (
                        <button onClick={() => setShowAnswer(true)} className="px-8 py-4 bg-yellow-500 text-white text-xl rounded-lg hover:bg-yellow-600 transition">Show Answer</button>
                    )}
                </div>
            );
        }
    };

    return (
        <div className="w-full h-screen bg-amber-50 flex flex-col">
            <div className="flex-1 p-8 overflow-auto">
                {renderSlide()}
            </div>
            <div className="bg-stone-100 border-t-2 border-stone-300 p-4 flex items-center justify-between">
                <button onClick={goHome} disabled={currentSlide === 0} className="p-3 bg-gray-200 rounded-lg hover:bg-gray-300 transition disabled:opacity-30 disabled:cursor-not-allowed">
                    <Home />
                </button>
                <div className="flex items-center gap-4">
                    <button onClick={prevSlide} disabled={currentSlide === 0} className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-30 disabled:cursor-not-allowed">
                        <ChevronLeft />
                    </button>
                    <span className="text-lg font-semibold min-w-24 text-center">{currentSlide + 1} / {slides.length}</span>
                    <button onClick={nextSlide} disabled={currentSlide === slides.length - 1} className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-30 disabled:cursor-not-allowed">
                        <ChevronRight />
                    </button>
                </div>
                <div className="w-12"></div>
            </div>
        </div>
    );
};

export default TeamQuiz;