
import Image from 'next/image';
import Advantages from '@/components/Advantages';
import Reviews from '@/components/Reviews';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-purple-500/30">
      <main>
        
        <section className="relative pt-[150px] md:pt-[200px] pb-60 px-4">
          <div className="max-w-[1071px] mx-auto text-center relative z-10">
            
           
            <h1 className=" font-medium tracking-[0.15em] leading-tight">
              <span className="uppercase block text-[46px] md:text-[75px] text-transparent bg-clip-text bg-gradient-to-r from-[#FF3BFF] via-[#ECBFBF] to-[#5C24BF]">
                The Best Website Ever
              </span>
              <span className="block text-[48px] md:text-[98px] text-white mt-2 font-normal tracking-[0.05em]">
                Scalable.
              </span>
            </h1>

            
            <p className="mt-8 max-w-2xl mx-auto text-gray-400 text-base md:text-lg font-light tracking-wide leading-relaxed">
              Our technology performing fast blockchain (120K TPS) and it has 
              guaranteed AI-based data security. Proof of Stake, its consensus 
              algorithm enables unlimited speeds.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mt-12">
              <button className="px-8 py-3 rounded-full border border-purple-500 hover:bg-purple-500 transition shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                Get started
              </button>
              <button className="px-8 py-3 rounded-full border border-gray-600 hover:border-white transition">
                Read more
              </button>
            </div>

           
            <div className="mt-24 relative w-full flex justify-center">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-blue-600/10 blur-[120px] rounded-full -z-10" />
              <Image 
                src="/robots.png" 
                alt="AI Robots"
                width={1100}
                height={600}
                priority
                className="w-full h-auto max-w-[1100px] opacity-120"
              />
              <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#050500] via-[#050505]/80 to-transparent z-20" />
            </div>
          </div>
        </section>

        <Advantages />
        <Reviews />
      </main>

      <Footer />
    </div>
  );
}