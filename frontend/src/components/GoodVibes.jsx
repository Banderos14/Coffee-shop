import barista from "../assets/barista_blok_4.png";
import matcha from "../assets/matcha_blok_4.png";
import hall from "../assets/hall_blok_4.png";

const GoodVibes = () => (
  <>
      {/* Блок с описанием кофе и картинками справа */}
      <div className="reveal bg-cream w-full self-stretch px-4 sm:px-10 pt-20 md:pt-28 lg:pt-40 inline-flex flex-col justify-start items-center">
        <div className="w-full max-w-[1200px] flex flex-col lg:flex-row justify-start items-stretch lg:items-center gap-10 lg:gap-6">
          <div className="flex-1 inline-flex flex-col justify-start items-start gap-10 lg:gap-20">
            <div className="self-stretch flex flex-col justify-start items-start gap-3">
              <div className="w-full max-w-[470px] justify-start text-forest heading-section font-normal font-['Calistoga']">Good Vibes. Great Coffee.</div>
              <div className="w-full max-w-[440px] justify-start text-forest text-lg font-normal font-['Cabin_Condensed'] leading-normal tracking-tight">At Brewhaus, we serve great coffee and fresh pastries with care and passion, creating a warm, cozy space that feels like home.</div>
            </div>
            <div className="w-full max-w-[486px] flex flex-col justify-start items-start">
              <div className="self-stretch inline-flex justify-start items-center">
                <div className="flex-1 min-w-0 p-3 sm:p-6 inline-flex flex-col justify-start items-center gap-3 sm:gap-4">
                  <div className="p-2 bg-forest rounded-full inline-flex justify-start items-center">
                    <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" clipRule="evenodd" d="M10.6231 6.24748C7.34553 7.26812 5.77865 11.2645 6.77055 16.0372C7.08681 17.5466 8.33747 17.5897 9.86127 16.641C11.4713 15.6202 13.3688 13.4783 14.7633 10.7326C16.2583 7.75689 13.9152 5.21244 10.6231 6.24748ZM12.1613 7.57C13.7858 8.53316 13.3688 10.1864 10.6519 13.3633L9.07062 15.2178L9.02751 13.8234C8.89815 9.41006 10.35 6.49185 12.1613 7.57ZM19.9528 8.92131C17.7247 9.95633 14.3177 14.3839 14.3177 16.2528C14.3177 17.4747 15.1946 17.4316 19.5072 15.994C22.9142 14.8584 24.553 14.2114 25.2861 13.3058C27.7155 10.3301 23.6042 7.22499 19.9528 8.92131ZM23.3167 10.2726C24.0786 11.437 22.2098 13.8377 19.9816 14.5708C18.1559 15.1747 16.9052 15.5052 17.0346 15.3184C17.1065 15.2322 17.5521 14.6427 18.0265 14.0103C20.269 11.0345 22.6986 9.32382 23.3167 10.2726ZM14.8064 19.1853C11.6582 19.7316 10.5225 21.8879 14.3032 23.1817C14.9645 23.4118 16.3877 24.073 17.4659 24.6481C20.6141 26.3587 22.181 26.3874 23.5036 24.7774C24.5242 23.5412 24.2654 21.5573 23.2879 20.0911C20.8872 16.4828 16.5027 18.8835 14.8064 19.1853ZM22.0804 20.666C22.8999 21.083 22.8711 22.0317 22.0085 22.9948C20.8441 24.2886 19.8666 24.2167 17.0921 22.6212L15.0796 21.4711C15.3957 21.4136 16.5315 21.2267 18.429 20.781C20.1685 20.3497 21.3904 20.321 22.0804 20.666Z" fill="#FCF3D9"/>
                    </svg>
                  </div>
                  <div className="w-full max-w-40 text-center justify-start text-forest text-lg sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">Great Coffee, Tasty Sips</div>
                </div>
                <div className="w-px self-stretch bg-forest/10" />
                <div className="flex-1 min-w-0 p-3 sm:p-6 inline-flex flex-col justify-start items-center gap-3 sm:gap-4">
                  <div className="p-2 bg-forest rounded-full inline-flex justify-start items-center">
                    <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.74222 20.6078C3.72512 14.1239 4.47517 7.94001 10.4757 6.42322C12.3092 5.95651 14.6595 6.48989 15.9596 7.65666L16.6263 8.25671L17.6097 7.67332C23.2935 4.23969 30.2941 10.5736 27.3272 16.4574C24.6269 21.8079 15.8429 27.5584 14.0427 25.1582C13.5094 24.4415 13.776 24.3414 15.1928 24.6915C16.5429 25.0248 22.7768 19.491 24.3269 16.5741C26.1937 13.0738 25.8271 11.1736 22.8435 8.77342C21.61 7.79 19.6932 8.22337 18.1931 9.85684C17.0096 11.1236 15.7762 11.2236 14.7594 9.6235C11.8758 5.1231 7.14208 8.69008 8.4922 14.3406C9.05892 16.6741 9.67567 17.8409 12.0259 20.9411C13.626 23.0413 13.676 23.1413 13.1426 23.4247C12.1258 23.9747 10.5424 22.958 8.74222 20.6078Z" fill="#FCF3D9"/>
                      <path d="M21.1267 10.9738C20.3099 10.8238 20.9933 9.90701 21.76 10.1737C22.3934 10.4071 23.2769 10.7904 23.6269 11.7738C24.0103 12.8073 23.2435 13.8073 22.8101 13.6907C22.4267 13.5907 22.3101 13.1573 22.3601 12.2739C22.4101 11.3905 21.9434 11.1238 21.1267 10.9738Z" fill="#FCF3D9"/>
                      <path d="M22.9936 16.2574C21.9101 16.5074 21.0934 15.6906 21.5768 15.1406C21.9435 14.7406 23.3269 14.7072 23.7269 15.1073C24.0603 15.4573 23.8436 16.0573 22.9936 16.2574Z" fill="#FCF3D9"/>
                    </svg>
                  </div>
                  <div className="w-full max-w-40 text-center justify-start text-forest text-lg sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">Warm, Cozy Atmosphere</div>
                </div>
              </div>
              <div className="self-stretch h-px bg-forest/10" />
              <div className="self-stretch inline-flex justify-start items-center">
                <div className="flex-1 min-w-0 p-3 sm:p-6 inline-flex flex-col justify-start items-center gap-3 sm:gap-4">
                  <div className="p-2 bg-forest rounded-full inline-flex justify-start items-center">
                    <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M23.0131 7.33581C19.4071 5.50419 17.1748 7.09254 19.8507 7.72216C26.6334 9.32482 27.5635 17.6959 21.0527 22.3751C13.3256 27.9128 3.62374 20.4147 8.5462 12.7162C10.6354 9.45361 12.9965 7.69354 15.3575 7.622C17.4324 7.56476 16.7742 6.52016 14.6564 6.52016C9.43342 6.52016 3.80979 13.1741 4.85438 18.1251C5.69864 22.1747 9.01846 24.8077 14.0983 25.4373C25.9323 26.9112 33.0583 12.43 23.0131 7.33581Z" fill="#FCF3D9"/>
                      <path d="M14.2556 18.44C13.626 17.4384 13.5688 17.3954 12.9392 17.4384C11.2936 17.5672 12.3811 19.9139 14.456 20.6866C16.1732 21.3305 18.8347 20.9871 19.7362 20.0284C21.0956 18.5831 20.7664 16.2936 19.3355 17.238C19.2496 17.2953 19.0494 17.6387 18.892 17.9821C17.8331 20.3289 15.5578 20.5435 14.2556 18.44Z" fill="#FCF3D9"/>
                      <path d="M20.4804 13.8611C19.9652 12.6305 19.1639 12.33 18.5915 13.1599C17.9047 14.1759 18.2911 15.1203 19.3929 15.1203C20.4947 15.1203 20.8381 14.734 20.4804 13.8611Z" fill="#FCF3D9"/>
                      <path d="M14.5419 14.0614C14.5419 13.0597 13.898 12.6018 13.0108 12.9739C12.2095 13.303 11.8374 14.8198 12.4098 15.3492C13.3113 16.1649 14.5419 15.4065 14.5419 14.0614Z" fill="#FCF3D9"/>
                    </svg>
                  </div>
                  <div className="w-full max-w-40 text-center justify-start text-forest text-lg sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">Speedy Service with a Smile</div>
                </div>
                <div className="w-px self-stretch bg-forest/10" />
                <div className="flex-1 min-w-0 p-3 sm:p-6 inline-flex flex-col justify-start items-center gap-3 sm:gap-4">
                  <div className="p-2 bg-forest rounded-full inline-flex justify-start items-center">
                    <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M27.7495 13.8429C24.0139 10.1631 20.9334 7.45896 18.9123 6.23234C17.2118 5.20088 15.8597 5.04754 14.2427 6.30204C12.5283 7.64017 10.1727 10.0516 7.34308 12.4629C3.78868 15.5017 4.68075 17.913 7.12005 18.15L8.23515 18.2615C8.27697 19.1258 8.45816 24.1577 8.56967 24.8964C8.61149 25.2031 8.5697 25.5515 8.45819 25.663C7.6358 26.4854 10.3539 26.7641 15.5669 26.4018C25.4914 25.7049 26.2859 25.5795 25.5889 24.7988C25.3381 24.5201 25.561 17.6482 25.561 17.6482L26.1883 17.4392C28.4882 16.7004 29.1295 15.195 27.7495 13.8429ZM15.1906 24.8407C14.9954 23.3073 14.7445 21.2166 15.1488 20.0178C15.7622 18.7633 16.7796 18.3731 17.7414 19.0003C18.6055 19.5718 18.9401 20.5615 18.9541 22.6383L18.9681 24.5201C18.9681 24.5061 15.9851 24.743 15.1906 24.8407ZM23.7072 24.3667L20.5013 24.4504C20.5013 24.4504 20.4734 23.5723 20.3898 22.3595C20.1946 19.1955 19.2887 18.0664 16.933 18.0803C14.0198 18.0942 13.1834 19.6554 13.7688 24.0183L13.8943 24.9522H10.9114L10.3678 18.5263C10.2423 17.0628 10.6326 16.561 14.4101 13.2017C16.8353 11.0552 16.3336 11.1388 17.9365 12.5884C19.0795 13.6199 23.6933 17.6063 23.6933 17.6063V24.3667H23.7072ZM25.7702 16.2962C25.0453 17.021 24.446 16.7004 21.5607 13.9823C16.1803 8.93645 16.9469 8.96433 12.0544 13.6757C10.4375 15.2228 9.48966 16.1289 8.87635 16.6028C7.59398 17.5785 6.71584 16.087 7.41278 15.0277C7.92851 14.2332 9.18298 12.9648 11.6362 10.4558C16.1106 5.86994 16.1803 5.81417 17.2257 6.60869C17.5044 6.81777 18.5499 7.76561 19.5255 8.69951C19.5396 8.71344 25.3938 14.1078 25.5054 14.2053C26.3556 14.9302 26.4392 15.6271 25.7702 16.2962Z" fill="#FCF3D9"/>
                      <path d="M15.344 13.4387C14.2009 13.9405 13.9222 15.6829 14.8561 16.561C15.79 17.4392 18.0759 17.1883 18.7171 16.1428C19.9297 14.1636 17.7275 12.4073 15.344 13.4387ZM17.4208 14.1636C18.1735 14.6932 17.6019 16.2125 16.6402 16.2125C15.8039 16.2125 15.7203 14.7211 16.5147 14.1078C16.8911 13.815 16.9329 13.829 17.4208 14.1636Z" fill="#FCF3D9"/>
                    </svg>
                  </div>
                  <div className="w-full max-w-40 text-center justify-start text-forest text-lg sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">Local & Sustainable</div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 h-[clamp(360px,110vw,560px)] lg:h-auto self-stretch flex justify-start items-start gap-3 sm:gap-6">
            <img className="flex-1 min-w-0 self-stretch object-cover rounded-3xl lg:rounded-[32px] border border-forest/10" src={barista} alt="Barista" />
            <div className="flex-1 min-w-0 self-stretch inline-flex flex-col justify-start items-start gap-3 sm:gap-6">
              <img className="self-stretch flex-1 min-h-0 object-cover rounded-3xl lg:rounded-[32px] border border-forest/10" src={hall} alt="Hall" />
              <img className="self-stretch flex-1 min-h-0 object-cover rounded-3xl lg:rounded-[32px] border border-forest/10" src={matcha} alt="Matcha" />
            </div>
          </div>
        </div>
      </div>

  </>
);

export default GoodVibes;
