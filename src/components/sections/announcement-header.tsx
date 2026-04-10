import React from 'react';

const AnnouncementHeader = () => {
  return (
    <div className="w-full bg-[#EBFA13] px-4 py-2.5 sm:px-7 sm:py-3 text-[10px] md:text-xs text-black">
      <div className="flex flex-col sm:flex-row justify-center items-center text-center uppercase tracking-[0.1em] font-sans font-semibold">
        <span className="tracking-[0.08em]">ARCHION launches AI-powered competition platform — connecting architects with the world&apos;s most ambitious projects.</span>
        <a
          href="/about"
          className="mt-1 sm:mt-0 sm:ml-2 flex items-center border-b border-black transition-all duration-300 hover:opacity-70"
        >
          Read more
          <svg
            width="11"
            height="11"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="ml-2"
          >
            <path
              d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5"
              stroke="black"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default AnnouncementHeader;