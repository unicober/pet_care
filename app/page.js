"use client";

import { useEffect, useRef, useState } from "react";

const services = [
  {
    title: "清爽基础洗",
    description: "适合日常清洁、短毛犬猫和定期维护。",
    price: "¥88",
    featured: false,
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M4 10h16" />
        <path d="M6 10v7a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-7" />
        <path d="M8 10V8a4 4 0 0 1 8 0v2" />
        <path d="M9 14h.01" />
        <path d="M15 14h.01" />
      </svg>
    ),
    items: ["温和沐浴与护毛素", "耳道清洁、脚底毛修剪", "低温吹干与基础梳理"],
  },
  {
    title: "皮毛养护洗",
    description: "适合换毛期、皮屑增多、毛发干枯的宠物。",
    price: "¥168",
    featured: true,
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 3 9.8 8.4 4 9l4.4 3.8L7.1 18.5 12 15.5l4.9 3-1.3-5.7L20 9l-5.8-.6L12 3Z" />
        <path d="M5 21h14" />
      </svg>
    ),
    items: ["皮肤状态评估与分区清洁", "深层去浮毛、护毛蒸养", "护理记录与居家建议"],
  },
  {
    title: "精修造型",
    description: "适合泰迪、比熊、雪纳瑞等需要造型的犬种。",
    price: "¥238",
    featured: false,
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="m14.5 4.5 5 5" />
        <path d="M5 19h5.5L20 9.5 14.5 4 5 13.5V19Z" />
        <path d="M12 7 17 12" />
      </svg>
    ),
    items: ["脸型、身体比例与尾型设计", "手剪精修与局部细节处理", "完成后拍照确认造型"],
  },
];

const processSlides = [
  {
    image: "/assets/grooming-carousel-dog-bath.png",
    alt: "小狗在温暖泡泡浴中放松洗澡",
    title: "温和入浴",
    text: "适应水温后再开始清洁，减少紧张感。",
    badge: "01 入店洗护",
  },
  {
    image: "/assets/grooming-carousel-cat-rinse.png",
    alt: "小猫在洗护盆中享受轻柔冲洗",
    title: "分区清洁",
    text: "眼鼻耳避水保护，按犬猫皮肤状态选择产品。",
    badge: "02 清洁记录",
  },
  {
    image: "/assets/grooming-carousel-dog-dry.png",
    alt: "小狗包着毛巾被轻柔吹干和梳理",
    title: "低噪吹护",
    text: "分段吹干、同步梳理毛结和皮肤异常。",
    badge: "03 吹干护理",
  },
  {
    image: "/assets/grooming-carousel-finished.png",
    alt: "洗护完成后的猫咪和狗狗干净放松地坐在一起",
    title: "完成反馈",
    text: "交付护理记录、照片与下次养护建议。",
    badge: "04 可追踪交付",
  },
];

const reviews = [
  {
    quote: "我家柯基很怕吹风，店员会分段休息，还拍视频同步状态。洗完毛很蓬，脚底也修得干净。",
    author: "麦麦家长 · 柯基",
  },
  {
    quote: "猫咪第一次出门洗澡，本来很担心。到店先让它适应环境，整个过程比想象中平稳。",
    author: "奶盖家长 · 英短",
  },
  {
    quote: "造型不是模板化剪短，会先沟通脸型和身体比例。比熊剪完很精神，照片也好看。",
    author: "布丁家长 · 比熊",
  },
  {
    quote: "预约前会问清楚皮肤情况，到店又重新检查了一遍。洗护记录写得很细，回家照着护理很省心。",
    author: "豆包家长 · 贵宾",
  },
  {
    quote: "我们家边牧毛量大，以前洗完总有结。这次梳得很透，吹干后没有潮味，摸起来很轻松。",
    author: "可乐家长 · 边牧",
  },
  {
    quote: "老年犬腿脚不太好，工作人员全程托着抱着，节奏很慢。洗完精神状态稳定，没有应激。",
    author: "团团家长 · 博美",
  },
  {
    quote: "耳朵和脚趾缝处理得很干净，还会提醒哪些地方近期要观察。不是只把毛洗香就结束。",
    author: "年糕家长 · 雪纳瑞",
  },
  {
    quote: "接送很准时，到店照片和完成照都会同步。对上班族很友好，价格和服务内容也讲得清楚。",
    author: "小栗家长 · 布偶",
  },
];

const reviewStats = {
  average: "4.9",
  count: "268",
  label: "客户平均评分",
};

const reviewLoop = [...reviews, ...reviews];

export default function Home() {
  const [activeProcessSlide, setActiveProcessSlide] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("预约信息已记录，门店会尽快联系确认。");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toastTimer = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveProcessSlide((current) => (current + 1) % processSlides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const choosePlan = (plan) => {
    setSelectedPlan(plan);
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setShowToast(false);

    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.error || "预约暂时提交失败，请稍后再试。");
      }

      setToastMessage("预约信息已记录，门店会尽快联系确认。");
      setShowToast(true);
      form.reset();
      setSelectedPlan("");
    } catch (error) {
      setToastMessage(error.message);
      setShowToast(true);
    } finally {
      setIsSubmitting(false);
      toastTimer.current = window.setTimeout(() => setShowToast(false), 3600);
    }
  };

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="PawSpa 萌爪洗护首页">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 21c4.5-3.7 8-6.7 8-11.2A5.8 5.8 0 0 0 14.2 4 5.6 5.6 0 0 0 12 4.5 5.6 5.6 0 0 0 9.8 4 5.8 5.8 0 0 0 4 9.8C4 14.3 7.5 17.3 12 21Z" />
              <path d="M9 10h.01" />
              <path d="M15 10h.01" />
              <path d="M9.5 14c1.5 1 3.5 1 5 0" />
            </svg>
          </span>
          PawSpa 萌爪洗护
        </a>
        <nav className="nav" aria-label="主导航">
          <a href="#services">服务套餐</a>
          <a href="#flow">洗护流程</a>
          <a href="#reviews">客户评价</a>
          <a href="#booking">在线预约</a>
        </nav>
        <a className="btn" href="#booking">
          立即预约
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-label="PawSpa 萌爪洗护">
          <div className="hero-content">
            <span className="tag">透明可视洗护 · 一宠一巾一消毒</span>
            <h1>PawSpa 萌爪洗护</h1>
            <p>
              为猫咪和狗狗提供温和洗浴、精修造型、皮毛护理与接送预约。门店采用低噪吹干区和分区护理台，让敏感宠物也能放松完成洗护。
            </p>
            <div className="hero-actions">
              <a className="btn" href="#booking">
                预约洗护
              </a>
              <a className="btn secondary" href="#services">
                查看套餐
              </a>
            </div>
            <div className="hero-strip" aria-label="门店数据">
              <div className="hero-stat">
                <strong>4.9</strong>
                <span>大众点评综合评分</span>
              </div>
              <div className="hero-stat">
                <strong>30min</strong>
                <span>市区接送响应</span>
              </div>
              <div className="hero-stat">
                <strong>7年</strong>
                <span>主理人洗护经验</span>
              </div>
            </div>
          </div>
        </section>

        <section className="services" id="services">
          <div className="section-head">
            <div>
              <h2>按宠物状态选择服务</h2>
              <p>基础清洁、皮毛养护、造型精修都可单独预约；到店后会先做皮肤、耳道、毛结和情绪评估。</p>
            </div>
          </div>
          <div className="cards">
            {services.map((service) => (
              <article className={`card${service.featured ? " featured" : ""}`} key={service.title}>
                <span className="icon" aria-hidden="true">
                  {service.icon}
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="price">
                  {service.price} <small>起</small>
                </div>
                <ul className="list">
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  className={`btn${service.featured ? "" : " secondary"} choose-plan`}
                  type="button"
                  onClick={() => choosePlan(service.title)}
                >
                  选择套餐
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="flow" id="flow">
          <div className="flow-grid">
            <div className="process-carousel" aria-label="宠物洗护过程轮播图">
              <div className="process-track" style={{ transform: `translateX(-${activeProcessSlide * 100}%)` }}>
                {processSlides.map((slide) => (
                  <figure className="process-slide" key={slide.badge}>
                    <img src={slide.image} alt={slide.alt} />
                    <figcaption className="process-caption">
                      <span>
                        <strong>{slide.title}</strong>
                        {slide.text}
                      </span>
                      <span className="process-badge">{slide.badge}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div className="process-dots" aria-label="切换洗护过程图片">
                {processSlides.map((slide, index) => (
                  <button
                    className={`process-dot${activeProcessSlide === index ? " active" : ""}`}
                    type="button"
                    aria-label={`查看${slide.title}`}
                    key={slide.badge}
                    onClick={() => setActiveProcessSlide(index)}
                  />
                ))}
              </div>
            </div>
            <div>
              <div className="section-head" style={{ margin: "0 0 24px" }}>
                <div>
                  <h2>洗护过程可追踪</h2>
                  <p>每只宠物独立建档，重点记录皮肤、毛结、耳道和情绪状态，避免下次护理重复踩坑。</p>
                </div>
              </div>
              <div className="steps">
                <div className="step">
                  <div className="step-number">01</div>
                  <div>
                    <h3>入店检查</h3>
                    <p>确认疫苗、皮肤、毛结和应激程度，明确是否适合当日洗护。</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">02</div>
                  <div>
                    <h3>分区清洁</h3>
                    <p>使用适合犬猫皮肤 pH 的产品，眼鼻耳重点避水保护。</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">03</div>
                  <div>
                    <h3>低噪吹干</h3>
                    <p>对敏感宠物采用渐进式风量，降低噪声和陌生环境压力。</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">04</div>
                  <div>
                    <h3>交付反馈</h3>
                    <p>同步本次护理记录、异常提醒和下一次建议预约周期。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="reviews" id="reviews">
          <div className="section-head">
            <div>
              <h2>被回头客记住的细节</h2>
              <p>我们重视洗护效果，也重视宠物在过程中是否被耐心对待。</p>
            </div>
            <div className="review-summary" aria-label={`${reviewStats.label} ${reviewStats.average} 分，共 ${reviewStats.count} 条反馈`}>
              <strong>{reviewStats.average}</strong>
              <span>{reviewStats.label}</span>
              <small>{reviewStats.count} 条真实反馈</small>
            </div>
          </div>
          <div className="review-carousel" aria-label="客户评价轮播">
            <div className="review-track">
            {reviewLoop.map((review, index) => (
              <article className="card review-card" key={`${review.author}-${index}`}>
                <div className="stars" aria-label="五星评价">★★★★★</div>
                <p className="quote">{review.quote}</p>
                <div className="author">{review.author}</div>
              </article>
            ))}
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="booking-wrap">
            <div className="booking-info">
              <h2>预约到店或上门接送</h2>
              <p>提交预约后，门店会在营业时间内联系确认宠物体型、毛量、服务项目和可选时段。</p>
              <div className="contact-box">
                <span>电话：400-888-2026</span>
                <span>地址：西安市曲江新区寒窑路饮马池旁，曲江玫瑰 ONE 西北侧</span>
                <span>营业：周一至周日 10:00 - 21:00</span>
              </div>
              <div className="store-map" aria-label="PawSpa 萌爪洗护位于西安曲江饮马池旁的示意地图">
                <img src="/assets/pawspa-qujiang-map.png" alt="可爱宠物店风格地图，标出 PawSpa 萌爪洗护在曲江池东侧饮马池旁的位置" />
                <div className="map-note">
                  <div>
                    <strong>PawSpa 萌爪洗护</strong>
                    西安曲江饮马池旁，靠近曲江寒窑与曲江玫瑰 ONE
                  </div>
                  <span className="map-scale">步行约 3 分钟</span>
                </div>
              </div>
            </div>
            <form id="bookingForm" onSubmit={handleSubmit}>
              <label>
                期望日期
                <input name="date" type="date" required />
              </label>
              <label>
                期望时段
                <select name="time" required defaultValue="">
                  <option value="">请选择</option>
                  <option>10:00 - 12:00</option>
                  <option>13:00 - 15:00</option>
                  <option>15:00 - 17:00</option>
                  <option>18:00 - 20:00</option>
                </select>
              </label>
              <label>
                家长姓名
                <input name="name" type="text" placeholder="例如：李女士" required />
              </label>
              <label>
                联系电话
                <input name="phone" type="tel" placeholder="用于确认预约" required />
              </label>
              <label>
                宠物类型
                <select name="pet" required defaultValue="">
                  <option value="">请选择</option>
                  <option>猫咪</option>
                  <option>小型犬</option>
                  <option>中型犬</option>
                  <option>大型犬</option>
                </select>
              </label>
              <label>
                服务套餐
                <select name="plan" id="planSelect" required value={selectedPlan} onChange={(event) => setSelectedPlan(event.target.value)}>
                  <option value="">请选择</option>
                  <option>清爽基础洗</option>
                  <option>皮毛养护洗</option>
                  <option>精修造型</option>
                  <option>到店评估后决定</option>
                </select>
              </label>
              <label className="full">
                备注
                <textarea name="note" placeholder="宠物年龄、体重、是否怕水、是否有皮肤问题等" />
              </label>
              <div className={`toast${showToast ? " show" : ""}`} id="toast">
                {toastMessage}
              </div>
              <button className="btn full" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "提交中..." : "提交预约"}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 PawSpa 萌爪洗护</span>
        <span>一宠一消毒 · 可视洗护 · 猫狗分区</span>
      </footer>
    </>
  );
}
