import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation
      home: 'Home',
      products: 'Products',
      about: 'About',
      contact: 'Contact',
      cart: 'Cart',
      
      // Homepage
      welcomeTitle: 'Eternal Elegance Collection',
      welcomeSubtitle: 'Six timeless rings, each with its own story',
      exploreCollection: 'Explore Collection Details',
      
      // Product Actions
      buyNow: 'Buy Now',
      addToCart: 'Add to Cart',
      viewDetails: 'View Details',
      
      // Product Info
      material: 'Material',
      size: 'Size',
      weight: 'Weight',
      price: 'Price',
      inStock: 'In Stock',
      outOfStock: 'Out of Stock',
      
      // Cart
      itemsInCart: 'items in cart',
      checkout: 'Checkout',
      total: 'Total',
      
      // Ring Names & Meanings
      rings: {
        solitaire: {
          name: 'Eternal Solitaire',
          meaning: 'Symbol of pure, everlasting love and commitment',
          description: 'A classic solitaire diamond ring that represents the eternal bond between two souls.'
        },
        vintage: {
          name: 'Vintage Rose',
          meaning: 'Embodies timeless romance and sophisticated elegance',
          description: 'Art Deco inspired design with intricate details that tell stories of enduring love.'
        },
        infinity: {
          name: 'Infinity Promise',
          meaning: 'Represents endless love and infinite possibilities',
          description: 'The infinity symbol intertwined with diamonds symbolizes love without boundaries.'
        },
        crown: {
          name: 'Royal Crown',
          meaning: 'Signifies nobility, strength, and regal beauty',
          description: 'A majestic design that makes every wearer feel like royalty.'
        },
        nature: {
          name: 'Nature\'s Embrace',
          meaning: 'Connects the wearer with natural harmony and growth',
          description: 'Leaf and vine motifs represent new beginnings and natural beauty.'
        },
        celestial: {
          name: 'Celestial Dream',
          meaning: 'Captures the magic of stars and cosmic wonder',
          description: 'Star and moon elements that bring celestial magic to everyday life.'
        }
      }
    }
  },
  zh: {
    translation: {
      // Navigation
      home: '首页',
      products: '产品',
      about: '关于我们',
      contact: '联系我们',
      cart: '购物车',
      
      // Homepage
      welcomeTitle: '永恒优雅系列',
      welcomeSubtitle: '六款永恒戒指，每一款都有属于自己的故事',
      exploreCollection: '探索系列详情',
      
      // Product Actions
      buyNow: '立即购买',
      addToCart: '加入购物车',
      viewDetails: '查看详情',
      
      // Product Info
      material: '材质',
      size: '尺寸',
      weight: '重量',
      price: '价格',
      inStock: '有库存',
      outOfStock: '缺货',
      
      // Cart
      itemsInCart: '件商品在购物车',
      checkout: '结算',
      total: '总计',
      
      // Ring Names & Meanings
      rings: {
        solitaire: {
          name: '永恒独钻',
          meaning: '纯真、永恒爱情与承诺的象征',
          description: '经典的独钻戒指，代表两个灵魂之间的永恒纽带。'
        },
        vintage: {
          name: '复古玫瑰',
          meaning: '体现永恒浪漫与优雅风范',
          description: '装饰艺术风格的设计，精致细节诉说着持久爱情的故事。'
        },
        infinity: {
          name: '无限承诺',
          meaning: '代表无尽的爱与无限的可能',
          description: '无限符号与钻石的交融，象征着没有界限的爱情。'
        },
        crown: {
          name: '皇室王冠',
          meaning: '象征高贵、力量与尊贵之美',
          description: '庄严的设计让每位佩戴者都如王室般尊贵。'
        },
        nature: {
          name: '自然拥抱',
          meaning: '连接佩戴者与自然和谐及成长',
          description: '叶片和藤蔓图案代表新的开始与自然之美。'
        },
        celestial: {
          name: '天体之梦',
          meaning: '捕捉星辰的魔力与宇宙奇迹',
          description: '星星和月亮元素为日常生活带来天体的魔力。'
        }
      }
    }
  },
  ja: {
    translation: {
      // Navigation
      home: 'ホーム',
      products: '製品',
      about: '会社概要',
      contact: 'お問い合わせ',
      cart: 'カート',
      
      // Homepage
      welcomeTitle: 'エターナル・エレガンス・コレクション',
      welcomeSubtitle: '6つの永遠のリング、それぞれに物語があります',
      exploreCollection: 'コレクション詳細を見る',
      
      // Product Actions
      buyNow: '今すぐ購入',
      addToCart: 'カートに追加',
      viewDetails: '詳細を見る',
      
      // Product Info
      material: '素材',
      size: 'サイズ',
      weight: '重量',
      price: '価格',
      inStock: '在庫あり',
      outOfStock: '在庫切れ',
      
      // Cart
      itemsInCart: '点の商品がカートに',
      checkout: 'レジに進む',
      total: '合計',
      
      // Ring Names & Meanings
      rings: {
        solitaire: {
          name: 'エターナル・ソリティア',
          meaning: '純粋で永続的な愛とコミットメントの象徴',
          description: '二つの魂の間の永遠の絆を表す古典的なソリティアダイヤモンドリング。'
        },
        vintage: {
          name: 'ヴィンテージローズ',
          meaning: '時代を超えたロマンスと洗練されたエレガンスを体現',
          description: 'アールデコにインスパイアされたデザインで、永続する愛の物語を語る繊細なディテール。'
        },
        infinity: {
          name: 'インフィニティ・プロミス',
          meaning: '無限の愛と無限の可能性を表現',
          description: 'ダイヤモンドと絡み合う無限大のシンボルは、境界のない愛を象徴。'
        },
        crown: {
          name: 'ロイヤルクラウン',
          meaning: '気品、強さ、王室の美しさを象徴',
          description: '着用者すべてを王室のように感じさせる威厳のあるデザイン。'
        },
        nature: {
          name: 'ネイチャーズ・エンブレース',
          meaning: '自然の調和と成長との繋がりを表現',
          description: '葉と蔦のモチーフは新しい始まりと自然の美しさを表現。'
        },
        celestial: {
          name: 'セレスティアル・ドリーム',
          meaning: '星の魔法と宇宙の不思議を捉える',
          description: '星と月の要素が日常生活に天体の魔法をもたらします。'
        }
      }
    }
  },
  ko: {
    translation: {
      // Navigation
      home: '홈',
      products: '제품',
      about: '회사 소개',
      contact: '연락처',
      cart: '장바구니',
      
      // Homepage
      welcomeTitle: '이터널 엘레강스 컬렉션',
      welcomeSubtitle: '각각의 이야기를 가진 6개의 영원한 반지',
      exploreCollection: '컬렉션 세부정보 보기',
      
      // Product Actions
      buyNow: '지금 구매',
      addToCart: '장바구니에 추가',
      viewDetails: '세부 정보 보기',
      
      // Product Info
      material: '소재',
      size: '크기',
      weight: '무게',
      price: '가격',
      inStock: '재고 있음',
      outOfStock: '품절',
      
      // Cart
      itemsInCart: '개 상품이 장바구니에',
      checkout: '결제하기',
      total: '총계',
      
      // Ring Names & Meanings
      rings: {
        solitaire: {
          name: '이터널 솔리테어',
          meaning: '순수하고 영원한 사랑과 약속의 상징',
          description: '두 영혼 사이의 영원한 유대를 나타내는 클래식한 솔리테어 다이아몬드 반지.'
        },
        vintage: {
          name: '빈티지 로즈',
          meaning: '시대를 초월한 로맨스와 세련된 우아함을 구현',
          description: '지속되는 사랑의 이야기를 전하는 정교한 디테일의 아르데코 영감 디자인.'
        },
        infinity: {
          name: '인피니티 프로미스',
          meaning: '끝없는 사랑과 무한한 가능성을 나타냄',
          description: '다이아몬드와 얽힌 무한대 기호는 경계 없는 사랑을 상징합니다.'
        },
        crown: {
          name: '로얄 크라운',
          meaning: '고귀함, 힘, 왕실의 아름다움을 상징',
          description: '모든 착용자를 왕족처럼 느끼게 하는 장엄한 디자인.'
        },
        nature: {
          name: '네이처스 엠브레이스',
          meaning: '자연의 조화와 성장과의 연결을 나타냄',
          description: '잎과 덩굴 모티프는 새로운 시작과 자연의 아름다움을 나타냅니다.'
        },
        celestial: {
          name: '셀레스티얼 드림',
          meaning: '별의 마법과 우주적 경이로움을 포착',
          description: '별과 달 요소가 일상생활에 천체의 마법을 가져다줍니다.'
        }
      }
    }
  },
  es: {
    translation: {
      // Navigation
      home: 'Inicio',
      products: 'Productos',
      about: 'Acerca de',
      contact: 'Contacto',
      cart: 'Carrito',
      
      // Homepage
      welcomeTitle: 'Colección Elegancia Eterna',
      welcomeSubtitle: 'Seis anillos eternos, cada uno con su propia historia',
      exploreCollection: 'Explorar Detalles de la Colección',
      
      // Product Actions
      buyNow: 'Comprar Ahora',
      addToCart: 'Añadir al Carrito',
      viewDetails: 'Ver Detalles',
      
      // Product Info
      material: 'Material',
      size: 'Tamaño',
      weight: 'Peso',
      price: 'Precio',
      inStock: 'En Stock',
      outOfStock: 'Agotado',
      
      // Cart
      itemsInCart: 'artículos en el carrito',
      checkout: 'Finalizar Compra',
      total: 'Total',
      
      // Ring Names & Meanings
      rings: {
        solitaire: {
          name: 'Solitario Eterno',
          meaning: 'Símbolo del amor puro, eterno y el compromiso',
          description: 'Un anillo de diamante solitario clásico que representa el vínculo eterno entre dos almas.'
        },
        vintage: {
          name: 'Rosa Vintage',
          meaning: 'Encarna el romance atemporal y la elegancia sofisticada',
          description: 'Diseño inspirado en Art Déco con detalles intrincados que cuentan historias de amor duradero.'
        },
        infinity: {
          name: 'Promesa Infinita',
          meaning: 'Representa el amor sin fin y las posibilidades infinitas',
          description: 'El símbolo del infinito entrelazado con diamantes simboliza el amor sin límites.'
        },
        crown: {
          name: 'Corona Real',
          meaning: 'Significa nobleza, fuerza y belleza real',
          description: 'Un diseño majestuoso que hace que cada portador se sienta como la realeza.'
        },
        nature: {
          name: 'Abrazo de la Naturaleza',
          meaning: 'Conecta al portador con la armonía natural y el crecimiento',
          description: 'Los motivos de hojas y enredaderas representan nuevos comienzos y belleza natural.'
        },
        celestial: {
          name: 'Sueño Celestial',
          meaning: 'Captura la magia de las estrellas y la maravilla cósmica',
          description: 'Elementos de estrellas y luna que traen magia celestial a la vida cotidiana.'
        }
      }
    }
  },
  fr: {
    translation: {
      // Navigation
      home: 'Accueil',
      products: 'Produits',
      about: 'À Propos',
      contact: 'Contact',
      cart: 'Panier',
      
      // Homepage
      welcomeTitle: 'Collection Élégance Éternelle',
      welcomeSubtitle: 'Six bagues intemporelles, chacune avec sa propre histoire',
      exploreCollection: 'Explorer les Détails de la Collection',
      
      // Product Actions
      buyNow: 'Acheter Maintenant',
      addToCart: 'Ajouter au Panier',
      viewDetails: 'Voir les Détails',
      
      // Product Info
      material: 'Matériau',
      size: 'Taille',
      weight: 'Poids',
      price: 'Prix',
      inStock: 'En Stock',
      outOfStock: 'Épuisé',
      
      // Cart
      itemsInCart: 'articles dans le panier',
      checkout: 'Commander',
      total: 'Total',
      
      // Ring Names & Meanings
      rings: {
        solitaire: {
          name: 'Solitaire Éternel',
          meaning: 'Symbole d\'amour pur, éternel et d\'engagement',
          description: 'Une bague diamant solitaire classique qui représente le lien éternel entre deux âmes.'
        },
        vintage: {
          name: 'Rose Vintage',
          meaning: 'Incarne le romance intemporel et l\'élégance sophistiquée',
          description: 'Design inspiré de l\'Art Déco avec des détails complexes qui racontent des histoires d\'amour durable.'
        },
        infinity: {
          name: 'Promesse Infinie',
          meaning: 'Représente l\'amour sans fin et les possibilités infinies',
          description: 'Le symbole de l\'infini entrelacé avec des diamants symbolise l\'amour sans limites.'
        },
        crown: {
          name: 'Couronne Royale',
          meaning: 'Signifie noblesse, force et beauté royale',
          description: 'Un design majestueux qui fait que chaque porteur se sent comme la royauté.'
        },
        nature: {
          name: 'Étreinte de la Nature',
          meaning: 'Connecte le porteur avec l\'harmonie naturelle et la croissance',
          description: 'Les motifs de feuilles et de vignes représentent de nouveaux commencements et la beauté naturelle.'
        },
        celestial: {
          name: 'Rêve Céleste',
          meaning: 'Capture la magie des étoiles et l\'émerveillement cosmique',
          description: 'Éléments d\'étoiles et de lune qui apportent la magie céleste à la vie quotidienne.'
        }
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;