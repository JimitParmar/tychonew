import Image from 'next/image';

// Define the props the component will accept
interface KalshiCardProps {
  question: string;
  market: string;
  iconSrc: string; // Path to your icon, e.g., "/crescent-star.svg"
  borderColor: string; // e.g., "border-red-600" or "border-[#00D296]"
}

const KalshiCard: React.FC<KalshiCardProps> = ({
  question,
  market,
  iconSrc,
  borderColor,
}) => {
  return (
    // Main container
    <div
      // Added md: prefixes to scale up padding, max-width
      className={`
        text-sm relative bg-black border md:border-2 border-${borderColor} rounded-lg md:rounded-xl 
        max-w-[150px] md:max-w-[250px] pl-2 py-3 pr-10
        md:max-w-xs md:pl-6 md:py-4 md:pr-16
      `}
    >
      {/* "Kalshi" Market Box */}
      <div
        // Added md: prefixes to scale up text and padding
        className={`
          absolute top-0 right-0 bg-${borderColor} text-white font-bold 
          text-[6px] md:text-[10px] px-1 py-1 rounded-bl-sm md:rounded-bl-md rounded-tr-sm md:rounded-tr-md 
          md:text-xs md:px-3
        `}
      >
        {market}
      </div>

      {/* Main Content (Flag + Text) */}
      {/* Added md:gap-6 to give the larger icon more space */}
      <div className="flex items-center gap-2 md:gap-6">
        {/* Icon Circle */}
        <div
          className={`flex-shrink-0 rounded-full flex items-center justify-center `}
        >
          {/*
            To make the image responsive, we render two versions:
            - One for mobile (12x12)
            - One for desktop (16x16)
          */}
          
          {/* Mobile Icon (hidden on md and up) */}
          <Image
            src={iconSrc}
            alt="Market Icon"
            width={12}
            height={12}
            className="md:hidden"
          />
          
          {/* Desktop Icon (hidden by default, shown on md and up) */}
          <Image
            src={iconSrc}
            alt="Market Icon"
            width={16}
            height={16}
            className="hidden md:block"
          />
        </div>

        {/* Question Text */}
        {/* Added md:text-sm to scale up text */}
        <h2 className="text-white text-[6px] md:text-[12px]  md:max-w-[70%] font-semibold leading-tight">
          {question}
        </h2>
      </div>
    </div>
  );
};

export default KalshiCard;