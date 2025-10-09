import { useState } from "react";
import { Link } from "wouter";
import { ChevronDown, Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./language-switcher";
import ceylonSapphireImage from "@assets/Obrazek_04.12.2022_v_21.04_1755801061035.webp";
import ceylonRubyImage from "@assets/Obrazek_04.12.2022_v_21.06_1755801197669.webp";
import ceylonEmeraldImage from "@assets/Obrazek_04.12.2022_v_21.15_1755801353646.webp";
import padparadschaImage from "@assets/sapphire_converted_1755801607506.webp";
import ceylonAlexandriteImage from "@assets/ceylon_alexandrite_equal_1755968020895.webp";
import ceylonCatsEyeImage from "@assets/ceylon_cats_eye_1755861222796.webp";
import ceylonStarSapphireImage from "@assets/Gemini_Generated_Image_3gyrjn3gyrjn3gyr (1)_1756102637350.png";
import allCeylonCollectionImage from "@assets/images (23)_1755851423647.jpg";
import ceylonStarRubyImage from "@assets/ChatGPT Image Aug 24, 2025, 06_37_38 AM_1755997670598.png";
import ceylonSpinelImage from "@assets/ChatGPT Image Aug 24, 2025, 06_40_29 AM_1755997869582.png";
import ceylonTourmalineImage from "@assets/ChatGPT Image Aug 24, 2025, 06_42_52 AM_1755997980304.png";
import ceylonAmethystImage from "@assets/ChatGPT Image Aug 24, 2025, 06_45_01 AM_1755998145494.png";
import ceylonAquamarineImage from "@assets/ChatGPT Image Aug 24, 2025, 06_45_59 AM_1755998181218.png";
import ceylonCitrineImage from "@assets/ceylon_citrine_menu_1755998551472.webp";
import ceylonGarnetImage from "@assets/ceylon_garnet_menu_1755998665738.webp";
import ceylonMoonstoneImage from "@assets/ceylon_moonstone_menu_1755998782078.webp";
import ceylonPeridotImage from "@assets/ceylon_peridot_menu_resized_1755999274851.webp";
import ceylonTopazImage from "@assets/ceylon_topaz_menu_resized_1755999404353.webp";
import ceylonChrysoberylImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";
import ceylonSapphirineImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";
import ceylonZirconImage from "@assets/ceylon_zircon_menu_1755999968402.webp";
import ceylonKornerupineImage from "@assets/ceylon_kornerupine_menu_resized_1756000267995.webp";
import ceylonSinhaliteImage from "@assets/ceylon_sinhalite_menu_resized_1756001500787.webp";
import ceylonScapoliteImage from "@assets/ceylon_scapolite_menu_1756001363832.webp";
import ringsImage from "@assets/IMG_8753_1756050526831.webp";
import earringsImage from "@assets/ChatGPT Image Aug 24, 2025, 09_34_22 PM_1756051471705.png";
import pendantsImage from "@assets/Royal Blue Sparkle Pendant_1756051806792.png";
import braceletsImage from "@assets/Sapphire and Diamond Tennis Bracelet_1756052138194.png";
import goldenRingsImage from "@assets/ChatGPT Image Aug 24, 2025, 09_48_28 PM_1756052342884.png";
import goldenEarringsImage from "@assets/ChatGPT Image Aug 24, 2025, 09_52_33 PM_1756052568710.png";
import goldenPendantImage from "@assets/Golden Heart with Diamond Halo_1756055230282.png";
import goldenBraceletImage from "@assets/ChatGPT Image Aug 24, 2025, 10_42_16 PM_1756055546127.png";
import silverRingsImage from "@assets/ChatGPT Image Aug 24, 2025, 10_44_55 PM_1756055704524.png";
import silverEarringsImage from "@assets/ChatGPT Image Aug 24, 2025, 10_48_05 PM_1756055896939.png";
import silverPendantImage from "@assets/Elegant Blue Sapphire and Diamond Necklace_1756056118445.png";
import silverBraceletImage from "@assets/ChatGPT Image Aug 24, 2025, 10_56_20 PM_1756056401282.png";
import redGemstoneJewelryImage from "@assets/Ruby and Diamond Elegance_1756081462602.png";
import greenGemstoneJewelryImage from "@assets/ChatGPT Image Aug 25, 2025, 05_59_19 AM_1756081768797.png";
import blueGemstoneJewelryImage from "@assets/Blue Sapphire Jewelry Set_1756057332906.png";
import pinkGemstoneJewelryImage from "@assets/Elegant Pink Gemstone Jewelry Set_1756058285935.png";
import purpleGemstoneJewelryImage from "@assets/ChatGPT Image Aug 24, 2025, 11_16_54 PM_1756057632861.png";
import yellowGemstoneJewelryImage from "@assets/Yellow Gemstone Jewelry Collection_1756057942744.png";
import brownGemstoneJewelryImage from "@assets/Elegant Brown Gemstone Jewelry Collection_1756058099891.png";
import rubyJewelryImage from "@assets/Radiant Ruby and Diamond Elegance_1756082470018.png";
import sapphireJewelryImage from "@assets/Sapphire Elegance with Diamond Halo_1756089768812.png";
import tanzaniteJewelryImage from "@assets/ChatGPT Image Aug 25, 2025, 05_58_02 AM_1756090114959.png";
import garnetJewelryImage from "@assets/ChatGPT Image Aug 25, 2025, 08_24_24 AM_1756090474173.png";
import emeraldJewelryImage from "@assets/ChatGPT Image Aug 25, 2025, 08_27_20 AM_1756090650527.png";
import tsavoriteJewelryImage from "@assets/ChatGPT Image Aug 25, 2025, 05_58_02 AM_1756091063355.png";
import chromeDiopsideJewelryImage from "@assets/ChatGPT Image Aug 25, 2025, 10_10_35 AM_1756096847945.png";
import ceylonIoliteImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";
import ceylonDiopsideImage from "@assets/ChatGPT Image Aug 25, 2025, 11_45_55 AM_1756102588132.png";
import ceylonKyaniteImage from "@assets/Gemini_Generated_Image_3gyrjn3gyrjn3gyr (1)_1756102637350.png";
import peridotJewelryImage from "@assets/ChatGPT Image Aug 25, 2025, 11_56_45 AM_1756103308502.webp";

export default function Navigation() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCeylonGemsDropdownOpen, setIsCeylonGemsDropdownOpen] = useState(false);
  const [isJewelryDropdownOpen, setIsJewelryDropdownOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="no-underline">
              <h1 className="text-2xl brand-title text-charcoal">
                <span className="text-gold">Manidara</span>
              </h1>
            </Link>
            <Link href="/admin/inventory" className="ml-4 text-sm text-gray-600 hover:text-blue-600 transition-colors">
              Admin
            </Link>
          </div>
          
          {/* Main Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <LanguageSwitcher />
            <div 
              className="relative group"
              onMouseEnter={() => setIsCeylonGemsDropdownOpen(true)}
              onMouseLeave={() => setIsCeylonGemsDropdownOpen(false)}
            >
              <button 
                className="text-charcoal hover:text-emerald font-medium transition-colors duration-200 flex items-center"
                data-testid="nav-ceylon-gems"
              >
                {t('nav.ceylonGems')} <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {/* Ceylon Gems Mega Menu */}
              {isCeylonGemsDropdownOpen && (
              <div className={`absolute top-full left-1/2 transform -translate-x-1/2 w-screen max-w-5xl bg-white shadow-luxury rounded-lg transition-all duration-300 mt-2 opacity-100 visible`}>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    
                    {/* Column 1: Selected Ceylon Gems */}
                    <div>
                      <h3 className="text-lg font-semibold text-charcoal mb-4 border-b border-gray-100 pb-2">Selected Ceylon Gems</h3>
                      <div className="space-y-1">
                        <a href="/ceylon-blue-sapphire" className="flex items-center space-x-2 text-charcoal hover:text-sapphire hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-selected-sapphires">
                          <img loading="lazy" 
                            src={ceylonSapphireImage} 
                            alt="Ceylon Blue Sapphire" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>{t('nav.ceylonBlueSapphire')}</span>
                        </a>
                        <a href="/ceylon-ruby" className="flex items-center space-x-2 text-charcoal hover:text-ruby hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-selected-rubies">
                          <img loading="lazy" 
                            src={ceylonRubyImage} 
                            alt="Ceylon Ruby" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>{t('nav.ceylonRuby')}</span>
                        </a>
                        <a href="/ceylon-emerald" className="flex items-center space-x-2 text-charcoal hover:text-emerald hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-selected-emeralds">
                          <img loading="lazy" 
                            src={ceylonEmeraldImage} 
                            alt="Ceylon Emerald" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>{t('nav.ceylonEmerald')}</span>
                        </a>
                        <a href="/padparadscha-sapphire" className="flex items-center space-x-2 text-charcoal hover:text-orange-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-padparadscha">
                          <img loading="lazy" 
                            src={padparadschaImage} 
                            alt="Padparadscha Sapphire" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Padparadscha Sapphire</span>
                        </a>
                        <Link href="/ceylon-alexandrite" className="flex items-center space-x-2 text-charcoal hover:text-purple-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-alexandrite">
                          <img loading="lazy" 
                            src={ceylonAlexandriteImage} 
                            alt="Ceylon Alexandrite" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Alexandrite</span>
                        </Link>
                        <a href="/ceylon-cats-eye" className="flex items-center space-x-2 text-charcoal hover:text-yellow-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-cats-eye">
                          <img loading="lazy" 
                            src={ceylonCatsEyeImage} 
                            alt="Ceylon Cat's Eye" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Cat's Eye</span>
                        </a>
                        <Link href="/ceylon-star-sapphire" className="flex items-center space-x-2 text-charcoal hover:text-blue-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-star-sapphire">
                          <img loading="lazy" 
                            src={ceylonStarSapphireImage} 
                            alt="Ceylon Star Sapphire" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Star Sapphire</span>
                        </Link>
                        <Link href="/ceylon-star-ruby" className="flex items-center space-x-2 text-charcoal hover:text-red-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-star-ruby">
                          <img loading="lazy" 
                            src={ceylonStarRubyImage} 
                            alt="Ceylon Star Ruby" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Star Ruby</span>
                        </Link>
                        <Link href="/ceylon-spinel" className="flex items-center space-x-2 text-charcoal hover:text-pink-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-spinel">
                          <img loading="lazy" 
                            src={ceylonSpinelImage} 
                            alt="Ceylon Spinel" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Spinel</span>
                        </Link>
                        <Link href="/ceylon-tourmaline" className="flex items-center space-x-2 text-charcoal hover:text-green-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-tourmaline">
                          <img loading="lazy" 
                            src={ceylonTourmalineImage} 
                            alt="Ceylon Tourmaline" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Tourmaline</span>
                        </Link>
                        <Link href="/ceylon-amethyst" className="flex items-center space-x-2 text-charcoal hover:text-purple-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-amethyst">
                          <img loading="lazy" 
                            src={ceylonAmethystImage} 
                            alt="Ceylon Amethyst" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Amethyst</span>
                        </Link>
                        <Link href="/ceylon-aquamarine" className="flex items-center space-x-2 text-charcoal hover:text-blue-400 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-aquamarine">
                          <img loading="lazy" 
                            src={ceylonAquamarineImage} 
                            alt="Ceylon Aquamarine" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Aquamarine</span>
                        </Link>
                        <a href="#ceylon-gems" className="flex items-center space-x-2 text-charcoal hover:text-gold hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-all-selected">
                          <img loading="lazy" 
                            src={allCeylonCollectionImage} 
                            alt="All Ceylon Collection" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>All Ceylon Collection</span>
                        </a>
                      </div>
                    </div>

                    {/* Column 2: Investment Ceylon Gems */}
                    <div>
                      <h3 className="text-lg font-semibold text-charcoal mb-4 border-b border-gray-100 pb-2">Investment Ceylon Gems</h3>
                      <div className="space-y-1">
                        <Link href="/ceylon-alexandrite" className="flex items-center space-x-2 text-charcoal hover:text-emerald hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-alexandrite-investment">
                          <img loading="lazy" 
                            src={ceylonAlexandriteImage} 
                            alt="Ceylon Alexandrite" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Alexandrite</span>
                        </Link>
                        <Link href="/ceylon-star-sapphire" className="flex items-center space-x-2 text-charcoal hover:text-blue-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-star-sapphire-investment">
                          <img loading="lazy" 
                            src={ceylonStarSapphireImage} 
                            alt="Ceylon Star Sapphire" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Star Sapphire</span>
                        </Link>
                        <Link href="/ceylon-star-ruby" className="flex items-center space-x-2 text-charcoal hover:text-ruby hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-star-ruby">
                          <img loading="lazy" 
                            src={ceylonStarRubyImage} 
                            alt="Ceylon Star Ruby" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Star Ruby</span>
                        </Link>
                        <Link href="/ceylon-spinel" className="flex items-center space-x-2 text-charcoal hover:text-ruby hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-spinel">
                          <img loading="lazy" 
                            src={ceylonSpinelImage} 
                            alt="Ceylon Spinel" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Spinel</span>
                        </Link>
                        <Link href="/ceylon-tourmaline" className="flex items-center space-x-2 text-charcoal hover:text-green-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-tourmaline">
                          <img loading="lazy" 
                            src={ceylonTourmalineImage} 
                            alt="Ceylon Tourmaline" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Tourmaline</span>
                        </Link>
                        <Link href="/ceylon-amethyst" className="flex items-center space-x-2 text-charcoal hover:text-purple-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-amethyst">
                          <img loading="lazy" 
                            src={ceylonAmethystImage} 
                            alt="Ceylon Amethyst" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Amethyst</span>
                        </Link>
                        <Link href="/ceylon-aquamarine" className="flex items-center space-x-2 text-charcoal hover:text-blue-400 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-aquamarine">
                          <img loading="lazy" 
                            src={ceylonAquamarineImage} 
                            alt="Ceylon Aquamarine" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Aquamarine</span>
                        </Link>
                      </div>
                    </div>

                    {/* Column 3: Popular Ceylon Gems */}
                    <div>
                      <h3 className="text-lg font-semibold text-charcoal mb-4 border-b border-gray-100 pb-2">Popular Ceylon Gems</h3>
                      <div className="space-y-1">
                        <Link href="/ceylon-amethyst" className="flex items-center space-x-2 text-charcoal hover:text-purple-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-amethyst-popular">
                          <img loading="lazy" 
                            src={ceylonAmethystImage} 
                            alt="Ceylon Amethyst" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Amethyst</span>
                        </Link>
                        <Link href="/ceylon-aquamarine" className="flex items-center space-x-2 text-charcoal hover:text-blue-400 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-aquamarine-popular">
                          <img loading="lazy" 
                            src={ceylonAquamarineImage} 
                            alt="Ceylon Aquamarine" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Aquamarine</span>
                        </Link>
                        <a href="/ceylon-citrine" className="flex items-center space-x-2 text-charcoal hover:text-yellow-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-citrine">
                          <img loading="lazy" 
                            src={ceylonCitrineImage} 
                            alt="Ceylon Citrine" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Citrine</span>
                        </a>
                        <a href="/ceylon-garnet" className="flex items-center space-x-2 text-charcoal hover:text-red-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-garnet">
                          <img loading="lazy" 
                            src={ceylonGarnetImage} 
                            alt="Ceylon Garnet" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Garnet</span>
                        </a>
                        <a href="/ceylon-moonstone" className="flex items-center space-x-2 text-charcoal hover:text-gray-400 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-moonstone">
                          <img loading="lazy" 
                            src={ceylonMoonstoneImage} 
                            alt="Ceylon Moonstone" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Moonstone</span>
                        </a>
                        <a href="/ceylon-peridot" className="flex items-center space-x-2 text-charcoal hover:text-green-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-peridot">
                          <img loading="lazy" 
                            src={ceylonPeridotImage} 
                            alt="Ceylon Peridot" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Peridot</span>
                        </a>
                        <a href="/ceylon-topaz" className="flex items-center space-x-2 text-charcoal hover:text-blue-400 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-topaz">
                          <img loading="lazy" 
                            src={ceylonTopazImage} 
                            alt="Ceylon Topaz" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Topaz</span>
                        </a>
                        <a href="/ceylon-iolite" className="flex items-center space-x-2 text-charcoal hover:text-purple-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-iolite">
                          <img loading="lazy" 
                            src={ceylonIoliteImage} 
                            alt="Ceylon Iolite" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Iolite</span>
                        </a>
                      </div>
                    </div>

                    {/* Column 4: Rare & Collector's Ceylon Gems */}
                    <div>
                      <h3 className="text-lg font-semibold text-charcoal mb-4 border-b border-gray-100 pb-2">Rare & Collector's Ceylon Gems</h3>
                      <div className="space-y-1">
                        <a href="/ceylon-chrysoberyl" className="flex items-center space-x-2 text-charcoal hover:text-yellow-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-chrysoberyl">
                          <img loading="lazy" 
                            src={ceylonChrysoberylImage} 
                            alt="Ceylon Chrysoberyl" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Chrysoberyl</span>
                        </a>
                        <a href="/ceylon-sapphirine" className="flex items-center space-x-2 text-charcoal hover:text-blue-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-sapphirine">
                          <img loading="lazy" 
                            src={ceylonSapphirineImage} 
                            alt="Ceylon Sapphirine" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Sapphirine</span>
                        </a>
                        <a href="/ceylon-scapolite" className="flex items-center space-x-2 text-charcoal hover:text-yellow-500 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-scapolite">
                          <img loading="lazy" 
                            src={ceylonScapoliteImage} 
                            alt="Ceylon Scapolite" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Scapolite</span>
                        </a>
                        <a href="/ceylon-zircon" className="flex items-center space-x-2 text-charcoal hover:text-blue-700 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-zircon">
                          <img loading="lazy" 
                            src={ceylonZirconImage} 
                            alt="Ceylon Zircon" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Zircon</span>
                        </a>
                        <a href="/ceylon-kornerupine" className="flex items-center space-x-2 text-charcoal hover:text-green-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-kornerupine">
                          <img loading="lazy" 
                            src={ceylonKornerupineImage} 
                            alt="Ceylon Kornerupine" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Kornerupine</span>
                        </a>
                        <a href="/ceylon-sinhalite" className="flex items-center space-x-2 text-charcoal hover:text-yellow-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-sinhalite">
                          <img loading="lazy" 
                            src={ceylonSinhaliteImage} 
                            alt="Ceylon Sinhalite" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Sinhalite</span>
                        </a>
                        <a href="/ceylon-diopside" className="flex items-center space-x-2 text-charcoal hover:text-green-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-diopside">
                          <img loading="lazy" 
                            src={ceylonDiopsideImage} 
                            alt="Ceylon Diopside" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Diopside</span>
                        </a>
                        <a href="/ceylon-kyanite" className="flex items-center space-x-2 text-charcoal hover:text-blue-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ceylon-kyanite">
                          <img loading="lazy" 
                            src={ceylonKyaniteImage} 
                            alt="Ceylon Kyanite" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ceylon Kyanite</span>
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
              )}
            </div>
            <div 
              className="relative group"
              onMouseEnter={() => setIsJewelryDropdownOpen(true)}
              onMouseLeave={() => setIsJewelryDropdownOpen(false)}
            >
              <button 
                className="menu-item text-charcoal hover:text-gold transition-colors duration-200 flex items-center"
                data-testid="nav-jewelry"
              >
                Jewelry <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {/* Jewelry Mega Menu */}
              {isJewelryDropdownOpen && (
              <div className={`navigation-dropdown absolute top-full left-1/2 transform -translate-x-1/2 w-screen max-w-6xl bg-white shadow-luxury rounded-lg transition-all duration-300 mt-2 opacity-100 visible`}>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    
                    {/* Column 1: Jewelry by Type */}
                    <div>
                      <h3 className="navigation-dropdown text-charcoal mb-4 border-b border-gray-100 pb-2">Jewelry by Type</h3>
                      <div className="space-y-1">
                        <Link href="/jewelry/rings" className="flex items-center space-x-2 text-charcoal hover:text-gold hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-rings">
                          <img loading="lazy" 
                            src={ringsImage} 
                            alt="Rings" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Rings</span>
                        </Link>
                        <Link href="/jewelry/earrings" className="flex items-center space-x-2 text-charcoal hover:text-gold hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-earrings">
                          <img loading="lazy" 
                            src={earringsImage} 
                            alt="Earrings" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Earrings</span>
                        </Link>
                        <Link href="/jewelry/pendants" className="flex items-center space-x-2 text-charcoal hover:text-gold hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-pendants">
                          <img loading="lazy" 
                            src={pendantsImage} 
                            alt="Pendants" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Pendants</span>
                        </Link>
                        <Link href="/jewelry/bracelets" className="flex items-center space-x-2 text-charcoal hover:text-gold hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-bracelets">
                          <img loading="lazy" 
                            src={braceletsImage} 
                            alt="Bracelets" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Bracelets</span>
                        </Link>
                      </div>
                    </div>

                    {/* Column 2: Golden Jewelry */}
                    <div>
                      <h3 className="text-lg font-semibold text-charcoal mb-4 border-b border-gray-100 pb-2">Golden Jewelry</h3>
                      <div className="space-y-1">
                        <Link href="/jewelry/golden-rings" className="flex items-center space-x-2 text-charcoal hover:text-yellow-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-golden-rings">
                          <img loading="lazy" 
                            src={goldenRingsImage} 
                            alt="Golden Rings" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Golden Rings</span>
                        </Link>
                        <Link href="/jewelry/golden-earrings" className="flex items-center space-x-2 text-charcoal hover:text-yellow-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-golden-earrings">
                          <img loading="lazy" 
                            src={goldenEarringsImage} 
                            alt="Golden Earrings" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Golden Earrings</span>
                        </Link>
                        <Link href="/jewelry/golden-pendants" className="flex items-center space-x-2 text-charcoal hover:text-yellow-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-golden-pendants">
                          <img loading="lazy" 
                            src={goldenPendantImage} 
                            alt="Golden Pendants" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Golden Pendants</span>
                        </Link>
                        <a href="/jewelry/golden-bracelets" className="flex items-center space-x-2 text-charcoal hover:text-yellow-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-golden-bracelet">
                          <img loading="lazy" 
                            src={goldenBraceletImage} 
                            alt="Golden Bracelet" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Golden Bracelet</span>
                        </a>
                      </div>
                    </div>

                    {/* Column 3: Silver Jewelry */}
                    <div>
                      <h3 className="text-lg font-semibold text-charcoal mb-4 border-b border-gray-100 pb-2">Silver Jewelry</h3>
                      <div className="space-y-1">
                        <Link href="/jewelry/silver-rings" className="flex items-center space-x-2 text-charcoal hover:text-gray-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-silver-rings">
                          <img loading="lazy" 
                            src={silverRingsImage} 
                            alt="Silver Rings" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Silver Rings</span>
                        </Link>
                        <Link href="/jewelry/silver-earrings" className="flex items-center space-x-2 text-charcoal hover:text-gray-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-silver-earrings">
                          <img loading="lazy" 
                            src={silverEarringsImage} 
                            alt="Silver Earrings" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Silver Earrings</span>
                        </Link>
                        <Link href="/jewelry/silver-pendants" className="flex items-center space-x-2 text-charcoal hover:text-gray-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-silver-pendant">
                          <img loading="lazy" 
                            src={silverPendantImage} 
                            alt="Silver Pendant" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Silver Pendants</span>
                        </Link>
                        <Link href="/silver-bracelet" className="flex items-center space-x-2 text-charcoal hover:text-gray-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-silver-bracelet">
                          <img loading="lazy" 
                            src={silverBraceletImage} 
                            alt="Silver Bracelet" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Silver Bracelet</span>
                        </Link>
                      </div>
                    </div>

                    {/* Column 4: Jewelry by Color */}
                    <div>
                      <h3 className="text-lg font-semibold text-charcoal mb-4 border-b border-gray-100 pb-2">Jewelry by Color</h3>
                      <div className="space-y-1">
                        <Link href="/red-gemstone-jewelry" className="flex items-center space-x-2 text-charcoal hover:text-red-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-red-jewelry">
                          <img loading="lazy" 
                            src={redGemstoneJewelryImage} 
                            alt="Red Gemstone Jewelry" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Red Gemstone Jewelry</span>
                        </Link>
                        <Link href="/green-gemstone-jewelry" className="flex items-center space-x-2 text-charcoal hover:text-green-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-green-jewelry">
                          <img loading="lazy" 
                            src={greenGemstoneJewelryImage} 
                            alt="Green Gemstone Jewelry" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Green Gemstone Jewelry</span>
                        </Link>
                        <Link href="/blue-gemstone-jewelry" className="flex items-center space-x-2 text-charcoal hover:text-blue-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-blue-jewelry">
                          <img loading="lazy" 
                            src={blueGemstoneJewelryImage} 
                            alt="Blue Gemstone Jewelry" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Blue Gemstone Jewelry</span>
                        </Link>
                        <Link href="/pink-gemstone-jewelry" className="flex items-center space-x-2 text-charcoal hover:text-pink-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-pink-jewelry">
                          <img loading="lazy" 
                            src={pinkGemstoneJewelryImage} 
                            alt="Pink Gemstone Jewelry" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Pink Gemstone Jewelry</span>
                        </Link>
                        <Link href="/purple-gemstone-jewelry" className="flex items-center space-x-2 text-charcoal hover:text-purple-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-purple-jewelry">
                          <img loading="lazy" 
                            src={purpleGemstoneJewelryImage} 
                            alt="Purple Gemstone Jewelry" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Purple Gemstone Jewelry</span>
                        </Link>
                        <Link href="/yellow-gemstone-jewelry" className="flex items-center space-x-2 text-charcoal hover:text-yellow-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-yellow-jewelry">
                          <img loading="lazy" 
                            src={yellowGemstoneJewelryImage} 
                            alt="Yellow Gemstone Jewelry" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Yellow Gemstone Jewelry</span>
                        </Link>
                        <Link href="/brown-gemstone-jewelry" className="flex items-center space-x-2 text-charcoal hover:text-amber-600 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-brown-jewelry">
                          <img loading="lazy" 
                            src={brownGemstoneJewelryImage} 
                            alt="Brown Gemstone Jewelry" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Brown Gemstone Jewelry</span>
                        </Link>
                      </div>
                    </div>

                    {/* Column 5: Jewelry by Gemstone */}
                    <div>
                      <h3 className="text-lg font-semibold text-charcoal mb-4 border-b border-gray-100 pb-2">Jewelry by Gemstone</h3>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-navy mb-2">Group A</p>
                        <Link href="/ruby-jewelry" className="flex items-center space-x-2 text-charcoal hover:text-ruby hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-ruby-jewelry">
                          <img loading="lazy" 
                            src={rubyJewelryImage} 
                            alt="Ruby Jewelry" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Ruby Jewelry</span>
                        </Link>
                        <Link href="/sapphire-jewelry" className="flex items-center space-x-2 text-charcoal hover:text-sapphire hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-sapphire-jewelry">
                          <img loading="lazy" 
                            src={sapphireJewelryImage} 
                            alt="Sapphire Jewelry" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Sapphire Jewelry</span>
                        </Link>
                        <Link href="/tanzanite-jewelry" className="flex items-center space-x-2 text-charcoal hover:text-purple-700 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-tanzanite-jewelry">
                          <img loading="lazy" 
                            src={tanzaniteJewelryImage} 
                            alt="Tanzanite Jewelry" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Tanzanite Jewelry</span>
                        </Link>
                        <Link href="/garnet-jewelry" className="flex items-center space-x-2 text-charcoal hover:text-red-700 hover:bg-ivory rounded-md py-1 px-2 transition-colors group" data-testid="nav-garnet-jewelry">
                          <img loading="lazy" 
                            src={garnetJewelryImage} 
                            alt="Garnet Jewelry" 
                            className="w-12 h-8 object-cover rounded shadow-sm group-hover:scale-105 transition-transform duration-200"
                          />
                          <span>Garnet Jewelry</span>
                        </Link>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
              )}
            </div>
            <a href="#investment" className="menu-item text-charcoal hover:text-emerald transition-colors duration-200" data-testid="nav-investment">Investment</a>
            <Link href="/about" className="menu-item text-charcoal hover:text-ruby transition-colors duration-200" data-testid="nav-about">About</Link>
            <Link href="/contact" className="bg-gold hover:bg-gold-dark text-white px-6 py-2 rounded-full menu-item transition-all duration-200 transform hover:scale-105" data-testid="nav-contact">Contact</Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              className="menu-item text-charcoal hover:text-gold"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-nav md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-2 space-y-1">
            <div className="border-b border-gray-100 pb-2 mb-2">
              <p className="mobile-nav px-4 py-2 text-charcoal">Ceylon Gems</p>
              <div className="pl-4 space-y-1">
                <a href="#ceylon-gems" className="block px-4 py-1 text-sm text-navy hover:text-emerald" data-testid="mobile-nav-ceylon-selected">Selected Ceylon Gems</a>
                <a href="#ceylon-gems" className="block px-4 py-1 text-sm text-navy hover:text-sapphire" data-testid="mobile-nav-ceylon-investment">Investment Ceylon Gems</a>
                <a href="#ceylon-gems" className="block px-4 py-1 text-sm text-navy hover:text-gold" data-testid="mobile-nav-ceylon-popular">Popular Ceylon Gems</a>
                <a href="#ceylon-gems" className="block px-4 py-1 text-sm text-navy hover:text-ruby" data-testid="mobile-nav-ceylon-rare">Rare Ceylon Gems</a>
              </div>
            </div>
            <div className="border-b border-gray-100 pb-2 mb-2">
              <p className="mobile-nav px-4 py-2 text-charcoal">Jewelry</p>
              <div className="pl-4 space-y-1">
                <p className="mobile-nav px-4 py-1 text-navy">By Type</p>
                <a href="#jewelry-rings" className="flex items-center px-6 py-1 text-sm text-navy hover:text-gold" data-testid="mobile-nav-rings">
                  <img loading="lazy" src={ringsImage} alt="Rings" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Rings</span>
                </a>
                <a href="#jewelry-earrings" className="flex items-center px-6 py-1 text-sm text-navy hover:text-gold" data-testid="mobile-nav-earrings">
                  <img loading="lazy" src={earringsImage} alt="Earrings" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Earrings</span>
                </a>
                <a href="#jewelry-pendants" className="flex items-center px-6 py-1 text-sm text-navy hover:text-gold" data-testid="mobile-nav-pendants">
                  <img loading="lazy" src={pendantsImage} alt="Pendants" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Pendants</span>
                </a>
                <a href="#jewelry-bracelets" className="flex items-center px-6 py-1 text-sm text-navy hover:text-gold" data-testid="mobile-nav-bracelets">
                  <img loading="lazy" src={braceletsImage} alt="Bracelets" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Bracelets</span>
                </a>
                
                <p className="mobile-nav px-4 py-1 text-navy mt-2">Golden Jewelry</p>
                <Link href="/jewelry/golden-rings" className="flex items-center px-6 py-1 text-sm text-navy hover:text-yellow-600" data-testid="mobile-nav-golden-rings">
                  <img loading="lazy" src={goldenRingsImage} alt="Golden Rings" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Golden Rings</span>
                </Link>
                <Link href="/jewelry/golden-earrings" className="flex items-center px-6 py-1 text-sm text-navy hover:text-yellow-600" data-testid="mobile-nav-golden-earrings">
                  <img loading="lazy" src={goldenEarringsImage} alt="Golden Earrings" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Golden Earrings</span>
                </Link>
                <Link href="/jewelry/golden-pendants" className="flex items-center px-6 py-1 text-sm text-navy hover:text-yellow-600" data-testid="mobile-nav-golden-pendants">
                  <img loading="lazy" src={goldenPendantImage} alt="Golden Pendants" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Golden Pendants</span>
                </Link>
                <a href="/jewelry/golden-bracelets" className="flex items-center px-6 py-1 text-sm text-navy hover:text-yellow-600" data-testid="mobile-nav-golden-bracelet">
                  <img loading="lazy" src={goldenBraceletImage} alt="Golden Bracelet" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Golden Bracelet</span>
                </a>
                
                <p className="mobile-nav px-4 py-1 text-navy mt-2">Silver Jewelry</p>
                <Link href="/jewelry/silver-rings" className="flex items-center px-6 py-1 text-sm text-navy hover:text-gray-600" data-testid="mobile-nav-silver-rings">
                  <img loading="lazy" src={silverRingsImage} alt="Silver Rings" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Silver Rings</span>
                </Link>
                <Link href="/jewelry/silver-earrings" className="flex items-center px-6 py-1 text-sm text-navy hover:text-gray-600" data-testid="mobile-nav-silver-earrings">
                  <img loading="lazy" src={silverEarringsImage} alt="Silver Earrings" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Silver Earrings</span>
                </Link>
                <Link href="/jewelry/silver-pendants" className="flex items-center px-6 py-1 text-sm text-navy hover:text-gray-600" data-testid="mobile-nav-silver-pendant">
                  <img loading="lazy" src={silverPendantImage} alt="Silver Pendant" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Silver Pendants</span>
                </Link>
                <Link href="/silver-bracelet" className="flex items-center px-6 py-1 text-sm text-navy hover:text-gray-600" data-testid="mobile-nav-silver-bracelet">
                  <img loading="lazy" src={silverBraceletImage} alt="Silver Bracelet" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Silver Bracelet</span>
                </Link>
                
                <p className="mobile-nav px-4 py-1 text-navy mt-2">By Color</p>
                <Link href="/red-gemstone-jewelry" className="flex items-center px-6 py-1 text-sm text-navy hover:text-red-600" data-testid="mobile-nav-red-jewelry">
                  <img loading="lazy" src={redGemstoneJewelryImage} alt="Red Gemstone Jewelry" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Red Gemstone Jewelry</span>
                </Link>
                <Link href="/green-gemstone-jewelry" className="flex items-center px-6 py-1 text-sm text-navy hover:text-green-600" data-testid="mobile-nav-green-jewelry">
                  <img loading="lazy" src={greenGemstoneJewelryImage} alt="Green Gemstone Jewelry" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Green Gemstone Jewelry</span>
                </Link>
                <Link href="/blue-gemstone-jewelry" className="flex items-center px-6 py-1 text-sm text-navy hover:text-blue-600" data-testid="mobile-nav-blue-jewelry">
                  <img loading="lazy" src={blueGemstoneJewelryImage} alt="Blue Gemstone Jewelry" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Blue Gemstone Jewelry</span>
                </Link>
                <Link href="/pink-gemstone-jewelry" className="flex items-center px-6 py-1 text-sm text-navy hover:text-pink-600" data-testid="mobile-nav-pink-jewelry">
                  <img loading="lazy" src={pinkGemstoneJewelryImage} alt="Pink Gemstone Jewelry" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Pink Gemstone Jewelry</span>
                </Link>
                <Link href="/purple-gemstone-jewelry" className="flex items-center px-6 py-1 text-sm text-navy hover:text-purple-600" data-testid="mobile-nav-purple-jewelry">
                  <img loading="lazy" src={purpleGemstoneJewelryImage} alt="Purple Gemstone Jewelry" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Purple Gemstone Jewelry</span>
                </Link>
                <Link href="/yellow-gemstone-jewelry" className="flex items-center px-6 py-1 text-sm text-navy hover:text-yellow-600" data-testid="mobile-nav-yellow-jewelry">
                  <img loading="lazy" src={yellowGemstoneJewelryImage} alt="Yellow Gemstone Jewelry" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Yellow Gemstone Jewelry</span>
                </Link>
                <Link href="/brown-gemstone-jewelry" className="flex items-center px-6 py-1 text-sm text-navy hover:text-amber-600" data-testid="mobile-nav-brown-jewelry">
                  <img loading="lazy" src={brownGemstoneJewelryImage} alt="Brown Gemstone Jewelry" className="w-6 h-4 object-cover rounded shadow-sm mr-2" />
                  <span>Brown Gemstone Jewelry</span>
                </Link>
                
                <p className="mobile-nav px-4 py-1 text-navy mt-2">By Gemstone</p>
                <Link href="/ruby-jewelry" className="block px-6 py-1 text-sm text-navy hover:text-ruby" data-testid="mobile-nav-ruby-jewelry">Ruby Jewelry</Link>
                <Link href="/sapphire-jewelry" className="block px-6 py-1 text-sm text-navy hover:text-sapphire" data-testid="mobile-nav-sapphire-jewelry">Sapphire Jewelry</Link>
                <Link href="/tanzanite-jewelry" className="block px-6 py-1 text-sm text-navy hover:text-purple-700" data-testid="mobile-nav-tanzanite-jewelry">Tanzanite Jewelry</Link>
                <Link href="/garnet-jewelry" className="block px-6 py-1 text-sm text-navy hover:text-red-700" data-testid="mobile-nav-garnet-jewelry">Garnet Jewelry</Link>
                <a href="#emerald-jewelry" className="block px-6 py-1 text-sm text-navy hover:text-emerald" data-testid="mobile-nav-emerald-jewelry">Emerald Jewelry</a>
              </div>
            </div>
            <a href="#investment" className="mobile-nav block px-4 py-2 text-charcoal hover:text-emerald" data-testid="mobile-nav-investment">{t('nav.investment')}</a>
            <Link href="/about" className="mobile-nav block px-4 py-2 text-charcoal hover:text-ruby" data-testid="mobile-nav-about">{t('nav.about')}</Link>
            <Link href="/contact" className="mobile-nav block px-4 py-2 text-charcoal hover:text-gold" data-testid="mobile-nav-contact">{t('nav.contact')}</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
