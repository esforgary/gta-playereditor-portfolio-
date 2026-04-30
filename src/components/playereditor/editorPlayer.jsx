import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import './editor-player.css';
import maleData from './img/male/male.json';
import femaleData from './img/female/female.json';

const CAROUSEL_DURATION = 380;
const TAB_EXIT_DURATION = 300;
const TAB_ENTER_DURATION = 300;

const NATIONALITIES = [
  'Адыг',
  'Русский',
  'Татарин',
  'Башкир',
  'Чеченец',
  'Армянин',
  'Грузин',
  'Казах',
  'Украинец',
  'Белорус',
];

const INITIAL_FORM_DATA = {
  name: '',
  surname: '',
  age: '',
  promoCode: '',
  friendNick: '',
  nationality: NATIONALITIES[0],
};

const INITIAL_SLIDER_VALUES = {
  similarity: 50,
  skinTone: 50,
  browHeight: 50,
  browDepth: 50,
  cheekboneWidth: 50,
  cheekboneHeight: 50,
  cheekDepth: 50,
  cheekHeight: 50,
  cheekWidth: 50,
  jawWidth: 50,
  jawForm: 50,
  chinHeight: 50,
  chinWidth: 50,
  chinDepth: 50,
  chinSpace: 50,
  neckCircle: 50,
  neckHeight: 50,
  noseWidth: 50,
  noseTipLength: 50,
  noseTipHeight: 50,
  noseBridgeDepth: 50,
  noseBreakage: 50,
  epicanthus: 50,
  lipsThickness: 50,
  hair: 50,
  hairStyle: 50,
  hairColor: 50,
  hairHighlighting: 50,
  eyebrows: 50,
  browColor: 50,
  eyesColor: 50,
  freckles: 50,
};

const DATA_FIELDS = [
  [
    { name: 'name', placeholder: 'Придумайте имя' },
    { name: 'surname', placeholder: 'Придумайте фамилию' },
  ],
  [{ name: 'age', placeholder: 'Укажите возраст (от 18 до 60)' }],
];

const EXTRA_INPUTS = [
  {
    name: 'promoCode',
    placeholder: 'Промокод',
    icon: (
      <svg width="15" height="12" viewBox="0 0 15 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 0H0V3.75C1.03553 3.75 1.875 4.58947 1.875 5.625C1.875 6.66053 1.03553 7.5 0 7.5V11.25H15V7.5C13.9644 7.5 13.125 6.66053 13.125 5.625C13.125 4.58947 13.9644 3.75 15 3.75V0ZM7.5 7.5C8.53553 7.5 9.375 6.66053 9.375 5.625C9.375 4.58947 8.53553 3.75 7.5 3.75C6.46447 3.75 5.625 4.58947 5.625 5.625C5.625 6.66053 6.46447 7.5 7.5 7.5Z" fill="#BDFF69" />
      </svg>
    ),
  },
  {
    name: 'friendNick',
    placeholder: 'Ник друга',
    icon: (
      <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.7428 0.0333666C6.22544 0.115693 5.66528 0.304365 5.27383 0.528204C4.53554 0.95028 3.76736 1.77797 3.44355 2.50024C2.89547 3.72272 2.9232 5.15079 3.5172 6.29449C4.14324 7.49995 5.25903 8.34632 6.55104 8.5958C6.92616 8.66824 7.73142 8.67992 8.09838 8.61823C9.2933 8.41743 10.3535 7.72038 11.0402 6.684C11.872 5.42868 11.9515 3.6483 11.2354 2.31543C10.5871 1.10906 9.41432 0.260054 8.10172 0.0470115C7.75433 -0.00939662 7.05558 -0.0163949 6.7428 0.0333666ZM3.52753 8.70239C2.28057 8.88181 1.40053 9.53346 0.805338 10.7181C0.257337 11.8089 -0.0447227 13.4155 0.00538627 14.973C0.0260483 15.6149 0.09949 15.9524 0.314544 16.3938C0.720195 17.2265 1.58501 17.8272 2.57251 17.9624C2.75625 17.9875 4.40043 18 7.53137 18C12.6673 18 12.5154 18.0057 13.1066 17.7898C13.8533 17.517 14.4661 16.9402 14.7647 16.2288C14.9389 15.814 14.9996 15.427 15 14.7294C15.0011 12.7686 14.5623 11.0897 13.7705 10.0253C13.1741 9.22349 12.3216 8.76555 11.2934 8.69465C10.8863 8.66655 10.7899 8.70302 10.0793 9.1533C9.78068 9.3425 9.50473 9.5171 9.46601 9.5413C9.28469 9.65461 8.55133 9.91502 8.23071 9.97994C7.54099 10.1196 6.80535 10.0539 6.11749 9.7912C5.68742 9.62697 5.51334 9.53476 4.9517 9.1737C4.26283 8.73084 4.20741 8.70573 3.89649 8.69571C3.75154 8.69103 3.58551 8.69405 3.52753 8.70239Z" fill="#BDFF69" />
      </svg>
    ),
  },
];

const FACE_SLIDERS = [
  {
    label: 'Сходство',
    name: 'similarity',
    minLabel: 'Мать',
    maxLabel: 'Отец',
    compact: true,
  },
  {
    label: 'Тон кожи',
    name: 'skinTone',
    minLabel: 'Темнее',
    maxLabel: 'Светлее',
    compact: true,
  },
];

const FACE_FEATURE_ROWS = [
  [
    { label: 'Высота бровей', name: 'browHeight' },
    { label: 'Глубина бровей', name: 'browDepth' },
  ],
  [
    { label: 'Высота скул', name: 'cheekboneHeight' },
    { label: 'Ширина скул', name: 'cheekboneWidth' },
  ],
  [{ label: 'Глубина щеки', name: 'cheekDepth' }],
  [
    { label: 'Ширина щеки', name: 'cheekWidth' },
    { label: 'Высота щек', name: 'cheekHeight' },
  ],
  [
    { label: 'Ширина челюсти', name: 'jawWidth' },
    { label: 'Форма челюсти', name: 'jawForm' },
  ],
  [
    { label: 'Высота подбородка', name: 'chinHeight' },
    { label: 'Ширина подбородка', name: 'chinWidth' },
  ],
  [
    { label: 'Глубина подбородка', name: 'chinDepth' },
    { label: 'Подбородочный отступ', name: 'chinSpace' },
  ],
  [{ label: 'Обхват шеи', name: 'neckCircle' }],
  [
    { label: 'Высота шеи', name: 'neckHeight' },
    { label: 'Ширина носа', name: 'noseWidth' },
  ],
  [
    { label: 'Длина кончика носа', name: 'noseTipLength' },
    { label: 'Высота кончика носа', name: 'noseTipHeight' },
  ],
  [
    { label: 'Глубина моста носа', name: 'noseBridgeDepth' },
    { label: 'Поломанность носа', name: 'noseBreakage' },
  ],
  [
    { label: 'Эпикантус', name: 'epicanthus' },
    { label: 'Толщина губ', name: 'lipsThickness' },
  ],
];

const APPEARANCE_ROWS = [
  [
    { label: 'Прическа', name: 'hair' },
    { label: 'Стиль прически', name: 'hairStyle' },
  ],
  [
    { label: 'Цвет волос', name: 'hairColor' },
    { label: 'Мелирование волос', name: 'hairHighlighting' },
  ],
  [{ label: 'Брови', name: 'eyebrows' }],
  [
    { label: 'Цвет бровей', name: 'browColor' },
    { label: 'Цвет глаз', name: 'eyesColor' },
  ],
  [{ label: 'Веснушки', name: 'freckles' }],
];

const getRangeStyle = (value) => ({
  background: `linear-gradient(to right, #4F4F64 0%, #4F4F64 ${value}%, #4F4F6440 ${value}%, #4F4F6440 100%)`,
});

const getCharacterImage = (folder, imageName) => require(`./img/${folder}/${imageName}`);

function useAnimatedCarousel(items, initialIndex = 0) {
  const [index, setIndex] = useState(initialIndex);
  const [animation, setAnimation] = useState(null);
  const [lastDirection, setLastDirection] = useState(null);
  const timeoutRef = useRef(null);

  const goTo = (direction) => {
    if (animation || items.length < 2) {
      return;
    }

    const nextIndex =
      direction === 'left'
        ? (index - 1 + items.length) % items.length
        : (index + 1) % items.length;

    setAnimation({ direction, nextIndex });
    timeoutRef.current = window.setTimeout(() => {
      setIndex(nextIndex);
      setLastDirection(direction);
      setAnimation(null);
    }, CAROUSEL_DURATION);
  };

  const setCarouselIndex = (nextIndex) => {
    window.clearTimeout(timeoutRef.current);
    setAnimation(null);
    setLastDirection(null);
    setIndex(((nextIndex % items.length) + items.length) % items.length);
  };

  return {
    index,
    currentItem: items[index],
    nextItem: animation ? items[animation.nextIndex] : null,
    direction: animation?.direction ?? null,
    transitionDirection: lastDirection,
    isAnimating: Boolean(animation),
    goPrev: () => goTo('left'),
    goNext: () => goTo('right'),
    setIndex: setCarouselIndex,
  };
}

function SectionCard({ icon, title, step, children, className = '' }) {
  return (
    <div className={`settings-container ${className}`.trim()}>
      <div className="card-head">
        <div className="row card-title-row">
          <div className="card-logo">{icon}</div>
          <p>{title}</p>
        </div>
        <div className="card-step">{step}</div>
      </div>
      {children}
    </div>
  );
}

function TextInput({ name, placeholder, value, onChange }) {
  return (
    <input
      type="text"
      className="card-input"
      placeholder={placeholder}
      name={name}
      value={value}
      onChange={onChange}
    />
  );
}

function IconInput({ name, placeholder, value, onChange, icon }) {
  return (
    <div className="input-with-logo">
      <div className="input-icon">{icon}</div>
      <input type="text" className="card-input-wl" placeholder={placeholder} name={name} value={value} onChange={onChange} />
    </div>
  );
}

function CarouselArrow({ direction, onClick, disabled, className = '' }) {
  const isPrev = direction === 'left';

  return (
    <button type="button" className={className} onClick={onClick} disabled={disabled}>
      <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        {isPrev ? (
          <path d="M0.527753 6.42549C-0.175952 6.0485 -0.175951 5.03951 0.527753 4.66253L8.99739 0.125222C9.93589 -0.37755 10.9056 0.739491 10.276 1.59807L7.81599 4.95264C7.55786 5.30463 7.55786 5.78338 7.81599 6.13537L10.276 9.48995C10.9056 10.3485 9.93589 11.4656 8.99739 10.9628L0.527753 6.42549Z" fill="#4F4F64" />
        ) : (
          <path d="M9.94881 6.42549C10.6525 6.0485 10.6525 5.03951 9.94881 4.66253L1.47917 0.125222C0.540668 -0.37755 -0.429073 0.739491 0.200549 1.59807L2.66057 4.95264C2.9187 5.30463 2.9187 5.78338 2.66057 6.13537L0.200549 9.48995C-0.429073 10.3485 0.540668 11.4656 1.47918 10.9628L9.94881 6.42549Z" fill="#4F4F64" />
        )}
      </svg>
    </button>
  );
}

function AnimatedCarousel({ currentLabel, nextLabel, direction, isAnimating, onPrev, onNext, className = '' }) {
  return (
    <div className={`selector ${className}`.trim()}>
      <CarouselArrow direction="left" onClick={onPrev} disabled={isAnimating} />
      <div className="selector-text-wrapper">
        <p
          className={`selector-text ${
            isAnimating && direction === 'right'
              ? 'selector-animate-out-right'
              : isAnimating && direction === 'left'
                ? 'selector-animate-out-left'
                : ''
          }`}
        >
          {currentLabel}
        </p>
        {isAnimating && nextLabel && (
          <p className={`selector-text ${direction === 'right' ? 'selector-animate-in-right' : 'selector-animate-in-left'}`}>{nextLabel}</p>
        )}
      </div>
      <CarouselArrow direction="right" onClick={onNext} disabled={isAnimating} />
    </div>
  );
}

function SelectorCard({ title, carousel }) {
  return (
    <div className="selector-card">
      <p className="selector-card-title">{title}</p>
      {carousel}
    </div>
  );
}

function RangeField({ label, value, name, onChange, minLabel, maxLabel, compact = false }) {
  return (
    <div className={`range-container ${compact ? 'range-container-compact' : ''}`}>
      <p className="range-title">{label}</p>
      <div className="range">
        {minLabel && <p>{minLabel}</p>}
        <input
          type="range"
          min="0"
          max="100"
          name={name}
          value={value}
          onChange={onChange}
          className={`custom-range ${compact ? 'm-w220px' : ''}`}
          style={getRangeStyle(value)}
        />
        {maxLabel && <p>{maxLabel}</p>}
      </div>
    </div>
  );
}

function GenderOption({ title, gender, selectedGender, onSelect, children }) {
  const isActive = selectedGender === gender;

  return (
    <button type="button" className={`gender ${gender} ${isActive ? 'active' : ''}`} onClick={() => onSelect(gender)}>
      {children}
      <div className="gender-title">{title}</div>
    </button>
  );
}

function CharacterImageCarousel({ folder, carousel, className = '', altPrefix, side = 'left' }) {
  const incomingClass = side === 'right' ? 'slide-from-right' : 'slide-from-left';
  const outgoingClass = side === 'right' ? 'slide-out-to-right' : 'slide-out-to-left';

  return (
    <div className={className}>
      <div className="character-image-stage">
        <img
          src={getCharacterImage(folder, carousel.currentItem.image)}
          className={`card-character-image ${carousel.isAnimating ? outgoingClass : ''}`.trim()}
          alt={`${altPrefix} ${carousel.currentItem.name}`}
        />
        {carousel.isAnimating && carousel.nextItem && (
          <img
            src={getCharacterImage(folder, carousel.nextItem.image)}
            className={`card-character-image card-character-image-enter ${incomingClass}`.trim()}
            alt={`${altPrefix} ${carousel.nextItem.name}`}
          />
        )}
      </div>
    </div>
  );
}

const EditorPlayer = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [renderedTab, setRenderedTab] = useState(0);
  const [tabAnimation, setTabAnimation] = useState(null);
  const [sectionStageHeight, setSectionStageHeight] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [sliderValues, setSliderValues] = useState(INITIAL_SLIDER_VALUES);
  const [displaySliderValues, setDisplaySliderValues] = useState(INITIAL_SLIDER_VALUES);
  const [selectedGender, setSelectedGender] = useState('male');
  const [isUiAnimating, setIsUiAnimating] = useState(false);
  const uiAnimationTimeoutRef = useRef(null);
  const sliderAnimationRef = useRef(null);
  const displaySliderValuesRef = useRef(INITIAL_SLIDER_VALUES);
  const tabAnimationTimeoutRef = useRef(null);
  const tabAnimationFrameRef = useRef(null);
  const currentSectionRef = useRef(null);
  const previousSectionHeightRef = useRef(null);

  const nationalityItems = useMemo(() => NATIONALITIES.map((label) => ({ label })), []);
  const nationalityCarousel = useAnimatedCarousel(nationalityItems);
  const motherCarousel = useAnimatedCarousel(femaleData);
  const fatherCarousel = useAnimatedCarousel(maleData);

  const handleInputChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSliderChange = ({ target: { name, value } }) => {
    const numericValue = Number(value);
    setSliderValues((prev) => ({ ...prev, [name]: numericValue }));
    setDisplaySliderValues((prev) => ({ ...prev, [name]: numericValue }));
  };

  useEffect(() => {
    displaySliderValuesRef.current = displaySliderValues;
  }, [displaySliderValues]);

  useEffect(() => {
    window.cancelAnimationFrame(sliderAnimationRef.current);

    const duration = 320;
    const startedAt = performance.now();
    const initialValues = displaySliderValuesRef.current;
    const targetValues = sliderValues;

    const tick = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValues = Object.fromEntries(
        Object.keys(targetValues).map((key) => [
          key,
          Math.round(initialValues[key] + (targetValues[key] - initialValues[key]) * eased),
        ])
      );

      setDisplaySliderValues(nextValues);

      if (progress < 1) {
        sliderAnimationRef.current = window.requestAnimationFrame(tick);
      }
    };

    sliderAnimationRef.current = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(sliderAnimationRef.current);
  }, [sliderValues]);

  const renderInputRows = () =>
    DATA_FIELDS.map((row, rowIndex) => (
      <div key={rowIndex} className={`form-grid ${row.length === 1 ? 'form-grid-single' : ''}`}>
        {row.map((field) => (
          <TextInput key={field.name} {...field} value={formData[field.name]} onChange={handleInputChange} />
        ))}
      </div>
    ));

  const renderRangeRows = (rows, compact = false) =>
    rows.map((row, rowIndex) => (
      <div key={rowIndex} className={`form-grid ${row.length === 1 ? 'form-grid-single' : ''} ${rowIndex < rows.length - 1 ? 'mb-20px' : ''}`}>
        {row.map((field) => (
          <RangeField
            key={field.name}
            {...field}
            compact={compact || field.compact}
            value={displaySliderValues[field.name]}
            onChange={handleSliderChange}
          />
        ))}
      </div>
    ));

  const resetAll = () => {
    window.clearTimeout(uiAnimationTimeoutRef.current);
    setIsUiAnimating(true);
    setFormData(INITIAL_FORM_DATA);
    setSliderValues(INITIAL_SLIDER_VALUES);
    setSelectedGender('male');
    nationalityCarousel.setIndex(0);
    motherCarousel.setIndex(0);
    fatherCarousel.setIndex(0);
    uiAnimationTimeoutRef.current = window.setTimeout(() => setIsUiAnimating(false), 450);
  };

  const randomValue = () => Math.floor(Math.random() * 101);

  const randomizeAll = () => {
    window.clearTimeout(uiAnimationTimeoutRef.current);
    setIsUiAnimating(true);
    const nationalityIndex = Math.floor(Math.random() * NATIONALITIES.length);
    const motherIndex = Math.floor(Math.random() * femaleData.length);
    const fatherIndex = Math.floor(Math.random() * maleData.length);
    const genders = ['male', 'female'];

    setFormData({
      name: `Player${Math.floor(Math.random() * 900 + 100)}`,
      surname: `User${Math.floor(Math.random() * 900 + 100)}`,
      age: String(Math.floor(Math.random() * 43) + 18),
      promoCode: `CODE${Math.floor(Math.random() * 9000 + 1000)}`,
      friendNick: `Friend${Math.floor(Math.random() * 900 + 100)}`,
      nationality: NATIONALITIES[nationalityIndex],
    });
    setSliderValues(Object.fromEntries(Object.keys(INITIAL_SLIDER_VALUES).map((key) => [key, randomValue()])));
    setSelectedGender(genders[Math.floor(Math.random() * genders.length)]);
    nationalityCarousel.setIndex(nationalityIndex);
    motherCarousel.setIndex(motherIndex);
    fatherCarousel.setIndex(fatherIndex);
    uiAnimationTimeoutRef.current = window.setTimeout(() => setIsUiAnimating(false), 450);
  };

  const handleTabChange = (nextTab) => {
    if (nextTab === activeTab || tabAnimation) {
      return;
    }

    window.clearTimeout(tabAnimationTimeoutRef.current);
    window.cancelAnimationFrame(tabAnimationFrameRef.current);
    previousSectionHeightRef.current = currentSectionRef.current?.offsetHeight ?? 0;
    setSectionStageHeight(previousSectionHeightRef.current || null);
    setActiveTab(nextTab);
    setTabAnimation({ from: renderedTab, to: nextTab, phase: 'exit' });
  };

  useLayoutEffect(() => {
    if (!tabAnimation) {
      return;
    }

    const currentHeight = currentSectionRef.current?.offsetHeight ?? 0;
    setSectionStageHeight(Math.max(previousSectionHeightRef.current ?? 0, currentHeight));
  }, [tabAnimation]);

  useEffect(() => {
    if (!tabAnimation) {
      return;
    }

    window.clearTimeout(tabAnimationTimeoutRef.current);
    window.cancelAnimationFrame(tabAnimationFrameRef.current);

    if (tabAnimation.phase === 'exit') {
      tabAnimationTimeoutRef.current = window.setTimeout(() => {
        setRenderedTab(tabAnimation.to);
        setTabAnimation((prev) => (prev ? { ...prev, phase: 'enter-ready' } : prev));
      }, TAB_EXIT_DURATION);
      return () => {
        window.clearTimeout(tabAnimationTimeoutRef.current);
        window.cancelAnimationFrame(tabAnimationFrameRef.current);
      };
    }

    if (tabAnimation.phase === 'enter-ready') {
      tabAnimationFrameRef.current = window.requestAnimationFrame(() => {
        setTabAnimation((prev) => (prev ? { ...prev, phase: 'enter' } : prev));
      });
      return () => {
        window.clearTimeout(tabAnimationTimeoutRef.current);
        window.cancelAnimationFrame(tabAnimationFrameRef.current);
      };
    }

    if (tabAnimation.phase === 'enter') {
      tabAnimationTimeoutRef.current = window.setTimeout(() => {
        previousSectionHeightRef.current = null;
        setTabAnimation(null);
        setSectionStageHeight(null);
      }, TAB_ENTER_DURATION);
      return () => {
        window.clearTimeout(tabAnimationTimeoutRef.current);
        window.cancelAnimationFrame(tabAnimationFrameRef.current);
      };
    }
  }, [tabAnimation]);

  useEffect(() => () => {
    window.clearTimeout(tabAnimationTimeoutRef.current);
    window.cancelAnimationFrame(tabAnimationFrameRef.current);
  }, []);

  const sections = [
    {
      title: 'Введите свои данные',
      step: 'Шаг 1',
      icon: (
        <svg width="26" height="21" viewBox="0 0 26 21" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M22.9992 0.0757013C22.9169 0.11838 22.5736 0.443827 22.2363 0.798968L21.623 1.44464L22.7055 2.58248L23.7879 3.72028L24.4424 3.03499C25.4489 1.98094 25.4496 1.90847 24.4619 0.858098C24.0918 0.464572 23.7291 0.109586 23.656 0.069183C23.4842 -0.0255385 23.1888 -0.0226415 22.9992 0.0757013ZM18.1158 5.13024C15.331 8.06195 15.5383 7.76341 15.5403 8.8385C15.5415 9.53663 15.6253 9.80719 15.8934 9.97888C16.0379 10.0714 16.14 10.0831 16.7951 10.0822C17.4135 10.0815 17.566 10.0655 17.7309 9.98427C17.8629 9.91924 18.7244 9.04885 20.341 7.34717L22.754 4.80717L21.6958 3.69478C21.1139 3.08299 20.6148 2.58243 20.5869 2.58243C20.5589 2.58243 19.4469 3.72892 18.1158 5.13024ZM0.932055 3.20617C0.585219 3.34631 0.301721 3.61832 0.138449 3.96761L0 4.26373V12.0753V19.8868L0.112936 20.109C0.291969 20.4612 0.541975 20.7148 0.856206 20.8629L1.14714 21L11.5323 20.9866L21.9174 20.9732L22.1253 20.8565C22.4515 20.6734 22.6653 20.4477 22.8143 20.129L22.9517 19.8351L22.9649 13.3183L22.9782 6.8016L20.8963 8.97528C18.6903 11.2787 18.6105 11.3486 17.9525 11.5558C17.5925 11.6692 16.5583 11.7152 16.0563 11.6402C15.0981 11.4971 14.3469 10.8052 14.1377 9.87315C14.0488 9.47682 14.0357 8.2845 14.1154 7.82983C14.1449 7.66098 14.2456 7.34867 14.3391 7.13574C14.5006 6.76798 14.5957 6.65732 16.2416 4.92419L17.974 3.09975L9.57804 3.10244C1.37119 3.10508 1.17645 3.10741 0.932055 3.20617ZM7.7423 6.79813C8.35776 6.95054 9.09118 7.41106 9.44201 7.86537C9.80445 8.33468 9.97255 8.84099 9.97231 9.4628C9.97191 10.5102 9.43772 11.6242 8.42218 12.6953C7.60287 13.5595 6.53995 14.3302 5.42418 14.8694L4.91432 15.1157L4.8829 15.5872C4.86561 15.8465 4.83675 16.6841 4.81882 17.4485C4.78902 18.7174 4.7772 18.8567 4.68332 19.0484C4.42943 19.5669 3.72645 19.5803 3.41837 19.0725C3.31883 18.9085 3.31681 18.8603 3.34302 17.2949L3.37001 15.686L2.89167 15.8075C2.27827 15.9635 2.0095 15.9648 1.79767 15.8129C1.49275 15.5943 1.38198 15.2215 1.52047 14.8801C1.64134 14.5821 1.80358 14.4768 2.34954 14.3419C2.62846 14.273 3.00514 14.1694 3.18669 14.1117C3.51658 14.0067 3.51673 14.0066 3.54328 13.7911C3.86957 11.1401 4.2598 9.59777 4.91215 8.38078C5.17171 7.89667 5.85095 7.16135 6.20582 6.98034C6.72149 6.71733 7.19116 6.66161 7.7423 6.79813ZM6.75927 8.47741C6.2629 8.80803 5.82382 9.74325 5.46299 11.2384C5.33321 11.7762 5.08276 13.2409 5.11483 13.2745C5.12492 13.2852 5.29696 13.197 5.49712 13.0787C7.11862 12.1201 8.3812 10.6684 8.48153 9.64744C8.53413 9.11211 8.28945 8.71848 7.73585 8.44772C7.3765 8.27198 7.05291 8.28181 6.75927 8.47741ZM11.3586 12.3491C11.7186 12.5467 11.8837 12.8328 11.96 13.391L12.0176 13.8119L12.3131 13.4958C12.7523 13.026 13.049 12.8981 13.4965 12.986C13.8271 13.0508 14.0343 13.2288 14.4029 13.7644C14.649 14.1221 14.7601 14.2439 14.8296 14.2323C14.8813 14.2236 15.4742 14.0527 16.1473 13.8524C17.5006 13.4497 17.5868 13.4427 17.8767 13.71C18.1821 13.9915 18.2258 14.4275 17.9825 14.7626C17.9152 14.8554 17.7977 14.9573 17.7216 14.9892C17.3262 15.1547 14.7645 15.8776 14.5734 15.8776C14.1398 15.8776 13.8474 15.6652 13.4643 15.0719L13.2516 14.7425L12.7578 15.2521C12.3059 15.7184 12.2405 15.7672 11.9891 15.826C11.2746 15.9927 10.617 15.4133 10.6132 14.6137C10.6114 14.2459 10.5502 14.291 9.75269 15.2495C8.80433 16.3891 8.65401 16.4828 8.16981 16.2366C7.95458 16.1272 7.75727 15.8153 7.75727 15.5844C7.75727 15.3237 7.93626 15.0632 8.9715 13.8172C9.84642 12.7641 10.1267 12.4597 10.3254 12.3469C10.6685 12.152 11.0007 12.1528 11.3586 12.3491Z" fill="black" />
        </svg>
      ),
      content: (
        <>
          {renderInputRows()}
          <div className="form-grid mb-20px">
            {EXTRA_INPUTS.map((field) => (
              <IconInput key={field.name} {...field} value={formData[field.name]} onChange={handleInputChange} />
            ))}
          </div>
          <p className="section-subtitle">Выберите национальность</p>
          <AnimatedCarousel
            currentLabel={nationalityCarousel.currentItem.label}
            nextLabel={nationalityCarousel.nextItem?.label}
            direction={nationalityCarousel.direction}
            isAnimating={nationalityCarousel.isAnimating}
            onPrev={() => {
              nationalityCarousel.goPrev();
              const nextIndex = (nationalityCarousel.index - 1 + NATIONALITIES.length) % NATIONALITIES.length;
              setFormData((prev) => ({ ...prev, nationality: NATIONALITIES[nextIndex] }));
            }}
            onNext={() => {
              nationalityCarousel.goNext();
              const nextIndex = (nationalityCarousel.index + 1) % NATIONALITIES.length;
              setFormData((prev) => ({ ...prev, nationality: NATIONALITIES[nextIndex] }));
            }}
          />
        </>
      ),
    },
    {
      title: 'Генетика',
      step: 'Шаг 2',
      className: 'settings-container-genetics',
      icon: (
        <svg width="20" height="25" viewBox="0 0 20 25" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18.5 23.5C18.5 23.0787 18.4772 22.6616 18.4329 22.25M18.4329 22.25H6M18.4329 22.25C18.2374 20.4386 17.6217 18.7338 16.6724 17.25M1 1C1 1.42126 1.02271 1.83839 1.06712 2.25M1.06712 2.25H13.5M1.06712 2.25C1.26257 4.06136 1.87824 5.76626 2.82757 7.25M1 23.5C1 18.3207 4.43339 13.769 9.41337 12.3462L10.0866 12.1538C15.0666 10.731 18.5 6.17924 18.5 1M10.375 7.25H2.82757M2.82757 7.25C4.3148 9.57438 6.62092 11.356 9.41337 12.1538L10.0866 12.3462C12.8791 13.144 15.1852 14.9256 16.6724 17.25M9.125 17.25H16.6724" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      content: (
        <>
          <p className="card-title">Выберите пол</p>
          <div className="gender-wrapper mb-20px">
            <GenderOption title="Мужской" gender="male" selectedGender={selectedGender} onSelect={setSelectedGender}>
              <div className="gender-img">
                <div className="gender-icon">
                  <svg width="35" height="64" viewBox="0 0 35 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M35 46.5C35 56.165 27.165 64 17.5 64C7.83502 64 0 56.165 0 46.5C0 36.835 7.83502 29 17.5 29C27.165 29 35 36.835 35 46.5ZM7 46.5C7 52.299 11.701 57 17.5 57C23.299 57 28 52.299 28 46.5C28 40.701 23.299 36 17.5 36C11.701 36 7 40.701 7 46.5Z" fill="#32ADE6" />
                    <rect x="14" y="14" width="8" height="16" fill="#32ADE6" />
                    <path d="M16.3176 2.617C17.1049 1.39235 18.8951 1.39235 19.6824 2.617L25.019 10.9185C25.8747 12.2495 24.919 14 23.3367 14H12.6633C11.081 14 10.1253 12.2495 10.981 10.9185L16.3176 2.617Z" fill="#32ADE6" />
                  </svg>
                </div>
                <div className="gender-icon-bg">
                  <svg width="56" height="102" viewBox="0 0 56 102" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g opacity="0.1">
                      <path d="M55.7812 27.8906C55.7812 12.4871 43.2942 0 27.8906 0C12.4871 0 0 12.4871 0 27.8906C0 43.2942 12.4871 55.7812 27.8906 55.7812C43.2942 55.7812 55.7812 43.2942 55.7812 27.8906ZM11.1562 27.8906C11.1562 18.6485 18.6485 11.1562 27.8906 11.1562C37.1328 11.1562 44.625 18.6485 44.625 27.8906C44.625 37.1328 37.1328 44.625 27.8906 44.625C18.6485 44.625 11.1562 37.1328 11.1562 27.8906Z" fill="#4F4F64" />
                      <rect width="12.75" height="25.5" transform="matrix(1 0 0 -1 22.3125 79.6875)" fill="#4F4F64" />
                      <path d="M27.0051 99.383C27.7924 100.608 29.5826 100.608 30.3699 99.383L41.0503 82.769C41.9059 81.438 40.9503 79.6875 39.3679 79.6875H18.0071C16.4247 79.6875 15.4691 81.438 16.3247 82.769L27.0051 99.383Z" fill="#4F4F64" />
                    </g>
                  </svg>
                </div>
              </div>
            </GenderOption>
            <GenderOption title="Женский" gender="female" selectedGender={selectedGender} onSelect={setSelectedGender}>
              <div className="gender-img">
                <div className="gender-icon">
                  <svg width="35" height="62" viewBox="0 0 35 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M35 17.5C35 7.83502 27.165 0 17.5 0C7.83502 0 0 7.83502 0 17.5C0 27.165 7.83502 35 17.5 35C27.165 35 35 27.165 35 17.5ZM7 17.5C7 11.701 11.701 7 17.5 7C23.299 7 28 11.701 28 17.5C28 23.299 23.299 28 17.5 28C11.701 28 7 23.299 7 17.5Z" fill="#4F4F64" />
                    <path d="M13.5 58C13.5 60.2091 15.2909 62 17.5 62C19.7091 62 21.5 60.2091 21.5 58V34H13.5V58Z" fill="#FF2D55" />
                    <rect x="7.5" y="48" width="20" height="8" rx="4" fill="#FF2D55" />
                  </svg>
                </div>
                <div className="gender-icon-bg">
                  <svg width="58" height="103" viewBox="0 0 58 103" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g opacity="0.11">
                      <path d="M58 73.7428C58 89.7591 45.0163 102.743 29 102.743C12.9837 102.743 0 89.7591 0 73.7428C0 57.7266 12.9837 44.7428 29 44.7428C45.0163 44.7428 58 57.7266 58 73.7428ZM11.6 73.7428C11.6 83.3526 19.3902 91.1428 29 91.1428C38.6098 91.1428 46.4 83.3526 46.4 73.7428C46.4 64.1331 38.6098 56.3428 29 56.3428C19.3902 56.3428 11.6 64.1331 11.6 73.7428Z" fill="#4F4F64" />
                      <path d="M22.3711 6.62857C22.3711 2.96771 25.3388 0 28.9997 0C32.6605 0 35.6282 2.96771 35.6282 6.62857V46.4H22.3711V6.62857Z" fill="#4F4F64" />
                      <rect width="33.1429" height="13.2571" rx="6.62857" transform="matrix(1 0 0 -1 12.4282 23.2)" fill="#4F4F64" />
                    </g>
                  </svg>
                </div>
              </div>
            </GenderOption>
          </div>
          <div className="card-img-wrapper mb-20px">
            <CharacterImageCarousel folder="female" carousel={motherCarousel} className="card-img-1" altPrefix="Мать" side="left" />
            <CharacterImageCarousel folder="male" carousel={fatherCarousel} className="card-img-2" altPrefix="Отец" side="right" />
          </div>
          <div className="form-grid mb-20px">
            <SelectorCard
              title="Мать"
              carousel={
                <AnimatedCarousel
                  currentLabel={motherCarousel.currentItem.name}
                  nextLabel={motherCarousel.nextItem?.name}
                  direction={motherCarousel.direction}
                  isAnimating={motherCarousel.isAnimating}
                  onPrev={motherCarousel.goPrev}
                  onNext={motherCarousel.goNext}
                  className="selector-plain"
                />
              }
            />
            <SelectorCard
              title="Отец"
              carousel={
                <AnimatedCarousel
                  currentLabel={fatherCarousel.currentItem.name}
                  nextLabel={fatherCarousel.nextItem?.name}
                  direction={fatherCarousel.direction}
                  isAnimating={fatherCarousel.isAnimating}
                  onPrev={fatherCarousel.goPrev}
                  onNext={fatherCarousel.goNext}
                  className="selector-plain"
                />
              }
            />
          </div>
          <div className="stack-gap">{renderRangeRows(FACE_SLIDERS.map((item) => [item]), true)}</div>
        </>
      ),
    },
    {
      title: 'Лицо',
      step: 'Шаг 3',
      className: 'settings-container-compact',
      icon: (
        <svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M23.3329 15.3131C23.3329 16.5212 22.68 17.5006 21.8746 17.5006C21.0692 17.5006 20.4163 16.5212 20.4163 15.3131C20.4163 14.105 21.0692 13.1256 21.8746 13.1256C22.68 13.1256 23.3329 14.105 23.3329 15.3131Z" fill="black" />
          <path d="M14.5832 15.3131C14.5832 16.5212 13.9302 17.5006 13.1248 17.5006C12.3194 17.5006 11.6665 16.5212 11.6665 15.3131C11.6665 14.105 12.3194 13.1256 13.1248 13.1256C13.9302 13.1256 14.5832 14.105 14.5832 15.3131Z" fill="black" />
          <path fillRule="evenodd" clipRule="evenodd" d="M19.3446 2.99127C19.4648 2.39928 20.0421 2.01679 20.6341 2.13694C26.7788 3.38415 31.6163 8.22154 32.8636 14.3662C32.9837 14.9583 32.6013 15.5355 32.0092 15.6556C31.4173 15.7758 30.8399 15.3934 30.7198 14.8014C29.6473 9.51769 25.4827 5.35318 20.1989 4.28072C19.607 4.16056 19.2244 3.58325 19.3446 2.99127ZM15.6553 2.99135C15.7755 3.58333 15.393 4.16064 14.801 4.2808C9.51722 5.35325 5.35266 9.51777 4.28011 14.8015C4.15994 15.3934 3.58263 15.776 2.99064 15.6558C2.39866 15.5356 2.01617 14.9583 2.13633 14.3663C3.38364 8.22163 8.22111 3.38422 14.3658 2.13701C14.9578 2.01686 15.5351 2.39935 15.6553 2.99135ZM2.99087 19.3454C3.58287 19.2252 4.16018 19.6077 4.28034 20.1997C5.35289 25.4834 9.51745 29.6479 14.8012 30.7204C15.3933 30.8405 15.7756 31.4177 15.6555 32.0098C15.5354 32.6018 14.9581 32.9843 14.3661 32.8641C8.22134 31.617 3.38388 26.7795 2.13657 20.6348C2.0164 20.0429 2.39889 19.4655 2.99087 19.3454ZM32.0092 19.3454C32.6013 19.4655 32.9837 20.0429 32.8636 20.6348C31.6163 26.7795 26.7788 31.617 20.6341 32.8641C20.0421 32.9843 19.4648 32.6018 19.3446 32.0098C19.2244 31.4177 19.607 30.8405 20.1989 30.7204C25.4827 29.6479 29.6473 25.4834 30.7198 20.1997C30.8399 19.6077 31.4173 19.2252 32.0092 19.3454ZM12.2462 22.6826C12.6059 22.1973 13.2909 22.0955 13.7762 22.4553C14.8384 23.2425 16.1204 23.6985 17.4998 23.6985C18.8793 23.6985 20.1614 23.2425 21.2235 22.4553C21.7089 22.0955 22.3938 22.1973 22.7535 22.6826C23.1132 23.1678 23.0114 23.8529 22.5261 24.2126C21.108 25.2637 19.3738 25.886 17.4998 25.886C15.6259 25.886 13.8916 25.2637 12.4735 24.2126C11.9882 23.8529 11.8864 23.1678 12.2462 22.6826Z" fill="black" />
        </svg>
      ),
      content: renderRangeRows(FACE_FEATURE_ROWS),
    },
    {
      title: 'Внешность',
      step: 'Шаг 4',
      className: 'settings-container-compact',
      icon: (
        <svg width="24" height="28" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M10.7885 0.0519037C9.9607 0.179967 9.06445 0.473456 8.43812 0.82165C7.25687 1.47821 6.02777 2.76574 5.50967 3.88926C4.63276 5.79089 4.67712 8.01233 5.62752 9.79143C6.62919 11.6666 8.41445 12.9832 10.4817 13.3712C11.0819 13.4839 12.3703 13.5021 12.9574 13.4061C14.8693 13.0938 16.5655 12.0095 17.6643 10.3973C18.9952 8.44461 19.1225 5.67514 17.9766 3.60179C16.9394 1.7252 15.0629 0.404529 12.9627 0.073129C12.4069 -0.014617 11.2889 -0.0255032 10.7885 0.0519037ZM5.64405 13.537C3.64891 13.8161 2.24085 14.8298 1.28854 16.6727C0.411739 18.3694 -0.0715564 20.8685 0.00861804 23.2914C0.0416773 24.2898 0.159184 24.8149 0.503271 25.5015C1.15231 26.7968 2.53602 27.7313 4.11601 27.9414C4.41 27.9806 7.04069 28 12.0502 28C20.2677 28 20.0246 28.0089 20.9706 27.673C22.1653 27.2487 23.1457 26.3514 23.6236 25.2448C23.9022 24.5995 23.9994 23.9975 24 22.9125C24.0017 19.8622 23.2997 17.2507 22.0328 15.5949C21.0785 14.3477 19.7145 13.6353 18.0694 13.525C17.4181 13.4813 17.2638 13.538 16.1268 14.2385C15.6491 14.5328 15.2076 14.8044 15.1456 14.842C14.8555 15.0183 13.6821 15.4234 13.1691 15.5244C12.0656 15.7416 10.8886 15.6394 9.78799 15.2308C9.09987 14.9753 8.82134 14.8318 7.92272 14.2702C6.82052 13.5813 6.73186 13.5422 6.23439 13.5267C6.00247 13.5194 5.73682 13.5241 5.64405 13.537Z" fill="black" />
        </svg>
      ),
      content: renderRangeRows(APPEARANCE_ROWS),
    },
  ];

  const navigationItems = [
    {
      label: 'Данные',
      icon: (
        <svg width="45" height="38" viewBox="0 0 45 38" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M41.0699 0.136983C40.923 0.214212 40.31 0.803116 39.7077 1.44575L38.6126 2.6141L40.5455 4.67307L42.4784 6.73194L43.6471 5.49188C45.4445 3.58456 45.4457 3.45342 43.6819 1.55275C43.021 0.840653 42.3734 0.198298 42.2428 0.125188C41.9361 -0.0462125 41.4086 -0.0409704 41.0699 0.136983ZM32.3497 9.28329C27.3768 14.5883 27.747 14.0481 27.7505 15.9935C27.7527 17.2568 27.9023 17.7463 28.3811 18.057C28.639 18.2244 28.8214 18.2456 29.9913 18.2441C31.0956 18.2427 31.3679 18.2137 31.6623 18.0668C31.898 17.9491 33.4364 16.3741 36.3232 13.2949L40.6322 8.69869L38.7426 6.68579C37.7033 5.57875 36.8121 4.67297 36.7623 4.67297C36.7123 4.67297 34.7266 6.74757 32.3497 9.28329ZM1.66438 5.80164C1.04503 6.05523 0.538787 6.54743 0.24723 7.17949L0 7.71532V21.8505V35.9857L0.201672 36.3877C0.521373 37.025 0.967812 37.4838 1.52894 37.7518L2.04847 38L20.5934 37.9758L39.1382 37.9515L39.5095 37.7403C40.0919 37.409 40.4737 37.0005 40.7398 36.424L40.9851 35.8921L41.0088 24.0999L41.0325 12.3077L37.3149 16.241C33.3755 20.4091 33.2331 20.5356 32.0581 20.9105C31.4151 21.1157 29.5683 21.199 28.672 21.0632C26.9608 20.8042 25.6194 19.5523 25.246 17.8657C25.0871 17.1485 25.0638 14.991 25.206 14.1683C25.2588 13.8627 25.4386 13.2976 25.6055 12.9123C25.8939 12.2468 26.0638 12.0466 29.0028 8.91044L32.0965 5.60908L17.1036 5.61395C2.44855 5.61872 2.1008 5.62293 1.66438 5.80164ZM13.8255 12.3014C14.9246 12.5772 16.2342 13.4105 16.8607 14.2326C17.508 15.0818 17.8081 15.998 17.8077 17.1232C17.807 19.0184 16.8531 21.0343 15.0396 22.9724C13.5765 24.5362 11.6785 25.9309 9.68604 26.9065L8.77557 27.3523L8.71946 28.2053C8.68859 28.6746 8.63705 30.1903 8.60503 31.5735C8.55182 33.8696 8.53071 34.1216 8.36308 34.4685C7.90969 35.4067 6.65437 35.431 6.10424 34.5122C5.92649 34.2153 5.92288 34.1282 5.96967 31.2956L6.01787 28.3842L5.16369 28.6041C4.06835 28.8863 3.5884 28.8886 3.21012 28.6139C2.66562 28.2183 2.46782 27.5437 2.71513 26.9259C2.93097 26.3867 3.22068 26.1962 4.19561 25.952C4.69368 25.8274 5.36633 25.6399 5.69051 25.5354C6.27961 25.3455 6.27987 25.3453 6.32728 24.9553C6.90995 20.1583 7.60679 17.3674 8.7717 15.1652C9.2352 14.2892 10.4481 12.9586 11.0818 12.6311C12.0027 12.1552 12.8414 12.0543 13.8255 12.3014ZM12.0701 15.3401C11.1838 15.9383 10.3997 17.6306 9.75534 20.3362C9.52359 21.3092 9.07636 23.9596 9.13362 24.0206C9.15165 24.0399 9.45886 23.8804 9.81629 23.6663C12.7118 21.9316 14.9664 19.3047 15.1456 17.4573C15.2395 16.4886 14.8026 15.7763 13.814 15.2863C13.1723 14.9684 12.5945 14.9861 12.0701 15.3401ZM20.2832 22.3461C20.926 22.7035 21.221 23.2212 21.3572 24.2314L21.46 24.993L21.9877 24.421C22.772 23.5708 23.3018 23.3395 24.1008 23.4984C24.6913 23.6158 25.0613 23.9378 25.7194 24.907C26.159 25.5543 26.3573 25.7747 26.4814 25.7537C26.5737 25.738 27.6325 25.4287 28.8345 25.0663C31.2511 24.3376 31.4051 24.3248 31.9227 24.8085C32.468 25.318 32.5462 26.1069 32.1117 26.7132C31.9914 26.8811 31.7817 27.0656 31.6457 27.1233C30.9396 27.4228 26.3651 28.7309 26.024 28.7309C25.2496 28.7309 24.7275 28.3466 24.0434 27.2729L23.6636 26.6769L22.7818 27.5991C21.9749 28.4427 21.858 28.5312 21.4091 28.6375C20.1333 28.9393 18.9589 27.8907 18.9521 26.4438C18.9489 25.7782 18.8397 25.8599 17.4155 27.5943C15.722 29.6564 15.4536 29.826 14.589 29.3805C14.2046 29.1825 13.8523 28.6181 13.8523 28.2004C13.8523 27.7286 14.1719 27.2572 16.0205 25.0025C17.5829 23.0969 18.0834 22.5461 18.4382 22.342C19.051 21.9893 19.6441 21.9907 20.2832 22.3461Z" fill="#4F4F64" />
        </svg>
      ),
    },
    {
      label: 'Генетика',
      icon: (
        <svg width="33" height="41" viewBox="0 0 33 41" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30.6667 39C30.6667 38.2979 30.6287 37.6027 30.5548 36.9167M30.5548 36.9167H9.83333M30.5548 36.9167C30.229 33.8977 29.2029 31.0562 27.6206 28.5833M1.5 1.5C1.5 2.2021 1.53785 2.89731 1.61187 3.58333M1.61187 3.58333H22.3333M1.61187 3.58333C1.93762 6.60227 2.96373 9.44377 4.54596 11.9167M1.5 39C1.5 30.3679 7.22231 22.7817 15.5223 20.4104L16.6444 20.0896C24.9444 17.7183 30.6667 10.1321 30.6667 1.5M17.125 11.9167H4.54596M4.54596 11.9167C7.02467 15.7906 10.8682 18.76 15.5223 20.0896L16.6444 20.4104C21.2985 21.74 25.1421 24.7094 27.6206 28.5833M15.0417 28.5833H27.6206" stroke="#4F4F64" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: 'Лицо',
      icon: (
        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M33.3329 21.8758C33.3329 23.6017 32.4002 25.0008 31.2496 25.0008C30.099 25.0008 29.1663 23.6017 29.1663 21.8758C29.1663 20.1499 30.099 18.7508 31.2496 18.7508C32.4002 18.7508 33.3329 20.1499 33.3329 21.8758Z" fill="#4F4F64" />
          <path d="M20.8329 21.8758C20.8329 23.6017 19.9002 25.0008 18.7496 25.0008C17.599 25.0008 16.6663 23.6017 16.6663 21.8758C16.6663 20.1499 17.599 18.7508 18.7496 18.7508C19.9002 18.7508 20.8329 20.1499 20.8329 21.8758Z" fill="#4F4F64" />
          <path fillRule="evenodd" clipRule="evenodd" d="M27.635 4.27325C27.8067 3.42754 28.6315 2.88112 29.4771 3.05277C38.2553 4.8345 45.1661 11.7451 46.948 20.5232C47.1194 21.369 46.5732 22.1935 45.7273 22.3652C44.8817 22.5369 44.0569 21.9906 43.8853 21.1448C42.3532 13.5967 36.4038 7.64739 28.8555 6.11531C28.0098 5.94366 27.4634 5.11893 27.635 4.27325ZM22.3646 4.27335C22.5363 5.11904 21.9898 5.94377 21.1442 6.11543C13.5959 7.6475 7.64655 13.5968 6.11434 21.145C5.94267 21.9906 5.11794 22.5371 4.27224 22.3654C3.42655 22.1937 2.88013 21.369 3.0518 20.5233C4.83367 11.7452 11.7443 4.8346 20.5225 3.05287C21.3682 2.88123 22.193 3.42764 22.3646 4.27335ZM4.27257 27.6362C5.11828 27.4646 5.94301 28.011 6.11467 28.8567C7.64688 36.4048 13.5963 42.3542 21.1444 43.8862C21.9903 44.0579 22.5365 44.8825 22.3648 45.7283C22.1934 46.574 21.3686 47.1204 20.5229 46.9487C11.7447 45.1671 4.83401 38.2565 3.05213 29.4783C2.88047 28.6327 3.42688 27.8079 4.27257 27.6362ZM45.7273 27.6362C46.5732 27.8079 47.1194 28.6327 46.948 29.4783C45.1661 38.2565 38.2553 45.1671 29.4771 46.9487C28.6315 47.1204 27.8067 46.574 27.635 45.7283C27.4634 44.8825 28.0098 44.0579 28.8555 43.8862C36.4038 42.3542 42.3532 36.4048 43.8853 28.8567C44.0569 28.011 44.8817 27.4646 45.7273 27.6362ZM17.4944 32.4037C18.0083 31.7104 18.9868 31.565 19.6801 32.079C21.1975 33.2035 23.029 33.855 24.9996 33.855C26.9703 33.855 28.8019 33.2035 30.3192 32.079C31.0125 31.565 31.9911 31.7104 32.5048 32.4037C33.0188 33.0969 32.8734 34.0756 32.18 34.5894C30.1542 36.091 27.6767 36.98 24.9996 36.98C22.3225 36.98 19.8451 36.091 17.8192 34.5894C17.126 34.0756 16.9805 33.0969 17.4944 32.4037Z" fill="#4F4F64" />
        </svg>
      ),
    },
    {
      label: 'Внешность',
      icon: (
        <svg width="36" height="41" viewBox="0 0 36 41" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M15.7974 0.0760018C14.5853 0.263523 13.2729 0.693275 12.3558 1.20313C10.6261 2.16453 8.82638 4.04983 8.06774 5.69498C6.78368 8.47952 6.84864 11.7323 8.24029 14.3375C9.70703 17.0832 12.3212 19.0111 15.3482 19.5793C16.227 19.7443 18.1136 19.7709 18.9733 19.6304C21.7729 19.173 24.2567 17.5853 25.8656 15.2247C27.8144 12.3653 28.0007 8.31003 26.3228 5.27404C24.8041 2.52619 22.0564 0.592346 18.9812 0.107082C18.1673 -0.0214034 16.5302 -0.0373439 15.7974 0.0760018ZM8.2645 19.8221C5.34304 20.2308 3.28125 21.7151 1.88679 24.4135C0.602903 26.8981 -0.104779 30.5575 0.0126193 34.1053C0.0610275 35.5672 0.233091 36.3361 0.736932 37.3415C1.68731 39.2381 3.71346 40.6065 6.02702 40.9143C6.4575 40.9715 10.3096 41 17.6449 41C29.6777 41 29.3218 41.013 30.707 40.5211C32.4564 39.8999 33.892 38.586 34.5917 36.9657C34.9997 36.0208 35.1419 35.1392 35.1429 33.5504C35.1454 29.0839 34.1175 25.26 32.2623 22.8354C30.865 21.0091 28.8676 19.966 26.4588 19.8045C25.5051 19.7405 25.2791 19.8235 23.6143 20.8492C22.9147 21.2801 22.2682 21.6778 22.1775 21.733C21.7527 21.991 20.0345 22.5842 19.2834 22.7321C17.6675 23.0502 15.944 22.9005 14.3324 22.3022C13.3248 21.9281 12.917 21.7181 11.6011 20.8956C9.98719 19.8869 9.85736 19.8297 9.12893 19.8069C8.78933 19.7962 8.40034 19.8031 8.2645 19.8221Z" fill="#4F4F64" />
        </svg>
      ),
    },
  ];

  const renderedSection = sections[renderedTab];
  const isLastStepExiting = tabAnimation?.from === sections.length - 1 && tabAnimation.phase === 'exit';
  const isCreateCharacterButtonVisible = renderedTab === sections.length - 1 && !isLastStepExiting;
  const sectionPanelStyle = tabAnimation
    ? {
        opacity: tabAnimation.phase === 'exit' || tabAnimation.phase === 'enter-ready' ? 0 : 1,
        transform: tabAnimation.phase === 'exit' || tabAnimation.phase === 'enter-ready' ? 'translateX(150px)' : 'translateX(0)',
        transition:
          tabAnimation.phase === 'exit'
            ? `opacity ${TAB_EXIT_DURATION}ms ease, transform ${TAB_EXIT_DURATION}ms ease`
            : tabAnimation.phase === 'enter'
              ? `opacity ${TAB_ENTER_DURATION}ms ease, transform ${TAB_ENTER_DURATION}ms ease`
              : 'none',
      }
    : undefined;

  return (
    <div className="wrapper">
      <div className="left-column">
        <div className="header">
          <div className="logo-text">logo</div>
        </div>
        <div className="main">
          <div className="navigation">
            {navigationItems.map((item, index) => (
              <div
                key={item.label}
                className={`nav-item ${activeTab === index ? 'active' : ''}`}
                onClick={() => handleTabChange(index)}
              >
                <span className="button nav-icon">{item.icon}</span>
                <span className="nav-label-slot">
                  {renderedTab === index && (
                    <span className={`nav-label ${tabAnimation?.from === index ? 'animate-out-right' : 'visible'}`}>
                      {item.label}
                    </span>
                  )}
                  {tabAnimation?.to === index && (
                    <span className="nav-label animate-in-right visible">
                      {item.label}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="footer">
          <button type="button" className="button reset" onClick={resetAll}>
            <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.81015 10.0426C6.77832 4.93447 12.3095 1.5 18.6429 1.5C28.1106 1.5 35.7857 9.17512 35.7857 18.6429C35.7857 28.1106 28.1106 35.7857 18.6429 35.7857C9.17512 35.7857 1.5 28.1106 1.5 18.6429" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12.2144 10.0714H3.64293V1.5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="button random" onClick={randomizeAll}>
            <svg width="39" height="39" viewBox="0 0 39 39" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M35.2294 0H3.37781C1.51172 0 0 1.51312 0 3.37781V35.2294C0 37.0955 1.51313 38.6072 3.37781 38.6072H35.2294C37.0955 38.6072 38.6072 37.0941 38.6072 35.2294V3.37781C38.6072 1.51172 37.0941 0 35.2294 0ZM7.54594 35.4502C5.12297 35.4502 3.15844 33.4856 3.15844 31.0627C3.15844 28.6397 5.12297 26.6752 7.54594 26.6752C9.96891 26.6752 11.9334 28.6397 11.9334 31.0627C11.9334 33.4856 9.96891 35.4502 7.54594 35.4502ZM7.54594 11.9334C5.12297 11.9334 3.15844 9.96891 3.15844 7.54594C3.15844 5.12297 5.12297 3.15844 7.54594 3.15844C9.96891 3.15844 11.9334 5.12297 11.9334 7.54594C11.9334 9.96891 9.96891 11.9334 7.54594 11.9334ZM19.3036 23.6911C16.8806 23.6911 14.9161 21.7266 14.9161 19.3036C14.9161 16.8806 16.8806 14.9161 19.3036 14.9161C21.7266 14.9161 23.6911 16.8806 23.6911 19.3036C23.6911 21.7266 21.7266 23.6911 19.3036 23.6911ZM31.0612 35.4502C28.6383 35.4502 26.6737 33.4856 26.6737 31.0627C26.6737 28.6397 28.6383 26.6752 31.0612 26.6752C33.4842 26.6752 35.4487 28.6397 35.4487 31.0627C35.4487 33.4856 33.4842 35.4502 31.0612 35.4502ZM31.0612 11.9334C28.6383 11.9334 26.6737 9.96891 26.6737 7.54594C26.6737 5.12297 28.6383 3.15844 31.0612 3.15844C33.4842 3.15844 35.4487 5.12297 35.4487 7.54594C35.4487 9.96891 33.4842 11.9334 31.0612 11.9334Z" fill="black" />
            </svg>
          </button>
        </div>
      </div>
      <div className="right-column">
        <div className={`content content-stack ${isUiAnimating ? 'ui-animate' : ''}`}>
          <div className="section-stage" style={sectionStageHeight ? { height: `${sectionStageHeight}px` } : undefined}>
            <div
              ref={currentSectionRef}
              className="section-panel"
              style={sectionPanelStyle}
            >
              <SectionCard
                icon={renderedSection.icon}
                title={renderedSection.title}
                step={renderedSection.step}
                className={renderedSection.className}
              >
                {renderedSection.content}
              </SectionCard>
            </div>
          </div>
        </div>
        <button type="button" className={`create-character-button create-character-button-floating ${isCreateCharacterButtonVisible ? 'visible' : ''}`}>
          Создать персонажа
        </button>
      </div>
    </div>
  );
};

export default EditorPlayer;
