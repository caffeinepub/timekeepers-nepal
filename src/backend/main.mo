import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  // Data Types
  type Product = {
    id : Nat;
    name : Text;
    category : Text;
    priceNPR : Nat;
    description : Text;
    movement : Text;
    glassType : Text;
    caseSize : Text;
    strapMaterial : Text;
    waterResistance : Text;
    inStock : Bool;
    featured : Bool;
  };

  type ContactMessage = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Int;
  };

  type NewsletterSubscriber = {
    email : Text;
    timestamp : Int;
  };

  // Maps for Data Storage
  var productMap : Map.Map<Nat, Product> = Map.empty<Nat, Product>();
  var messageMap : Map.Map<Nat, ContactMessage> = Map.empty<Nat, ContactMessage>();
  var newsletterMap : Map.Map<Text, NewsletterSubscriber> = Map.empty<Text, NewsletterSubscriber>();

  var nextProductId = 1;
  var nextMessageId = 1;

  // Seed Data
  public shared ({ caller }) func init() : async () {
    if (caller.toText() != "hvg4t-c7ckn-cm5mt-n3kxo-ns6yh-lqm5q-kiny2-biamz-lqd7p-4azko-bqe") {
      Runtime.trap("Canister not authorized to call init");
    };

    let products = [
      // Swiss Luxury Watches
      {
        id = nextProductId;
        name = "Omega Speedmaster";
        category = "swiss";
        priceNPR = 650_000;
        description = "Legendary chronograph from Omega with automatic movement.";
        movement = "Omega 1861";
        glassType = "Sapphire Crystal";
        caseSize = "42mm";
        strapMaterial = "Steel Bracelet";
        waterResistance = "50m";
        inStock = true;
        featured = true;
      },
      {
        id = nextProductId + 1;
        name = "Rolex Datejust";
        category = "swiss";
        priceNPR = 850_000;
        description = "Timeless luxury watch from Rolex with automatic movement.";
        movement = "Rolex 3235";
        glassType = "Sapphire Crystal";
        caseSize = "36mm";
        strapMaterial = "Oystersteel";
        waterResistance = "100m";
        inStock = true;
        featured = false;
      },
      {
        id = nextProductId + 2;
        name = "TAG Heuer Carrera";
        category = "swiss";
        priceNPR = 250_000;
        description = "Sophisticated chronograph from TAG Heuer with automatic movement.";
        movement = "Calibre 16";
        glassType = "Sapphire Crystal";
        caseSize = "41mm";
        strapMaterial = "Leather Strap";
        waterResistance = "100m";
        inStock = false;
        featured = false;
      },

      // Everyday Minimalist Watches
      {
        id = nextProductId + 3;
        name = "Tissot PRX";
        category = "minimalist";
        priceNPR = 55_000;
        description = "Popular minimalist watch from Tissot with quartz movement.";
        movement = "ETA F06.115";
        glassType = "Sapphire Crystal";
        caseSize = "40mm";
        strapMaterial = "Stainless Steel";
        waterResistance = "100m";
        inStock = true;
        featured = true;
      },
      {
        id = nextProductId + 4;
        name = "Daniel Wellington Classic";
        category = "minimalist";
        priceNPR = 25_000;
        description = "Slim and elegant watch from Daniel Wellington with quartz movement.";
        movement = "Miyota 2025";
        glassType = "Mineral Glass";
        caseSize = "36mm";
        strapMaterial = "Leather Strap";
        waterResistance = "30m";
        inStock = true;
        featured = false;
      },
      {
        id = nextProductId + 5;
        name = "MVMT Chrono";
        category = "minimalist";
        priceNPR = 75_000;
        description = "Modern minimalistic chronograph from MVMT with quartz movement.";
        movement = "Seiko VD53";
        glassType = "Mineral Glass";
        caseSize = "44mm";
        strapMaterial = "Stainless Steel / Leather";
        waterResistance = "50m";
        inStock = true;
        featured = false;
      },

      // Smartwatches
      {
        id = nextProductId + 6;
        name = "Apple Watch Series 9";
        category = "smart";
        priceNPR = 95_000;
        description = "Premium smartwatch from Apple with advanced health features.";
        movement = "Apple S9 SiP";
        glassType = "Ion-X Glass";
        caseSize = "41mm / 45mm";
        strapMaterial = "Multiple Options";
        waterResistance = "50m";
        inStock = true;
        featured = true;
      },
      {
        id = nextProductId + 7;
        name = "Samsung Galaxy Watch 4";
        category = "smart";
        priceNPR = 65_000;
        description = "Versatile smartwatch from Samsung with Wear OS.";
        movement = "Exynos W920";
        glassType = "Gorilla Glass DX+";
        caseSize = "40mm / 44mm";
        strapMaterial = "Multiple Options";
        waterResistance = "50m";
        inStock = false;
        featured = false;
      },
      {
        id = nextProductId + 8;
        name = "Fitbit Sense 2";
        category = "smart";
        priceNPR = 35_000;
        description = "Health-focused smartwatch from Fitbit.";
        movement = "Fitbit Custom";
        glassType = "Gorilla Glass 3";
        caseSize = "40mm";
        strapMaterial = "Silicone Strap";
        waterResistance = "50m";
        inStock = true;
        featured = false;
      },
    ];

    for (product in products.values()) {
      productMap.add(product.id, product);
      nextProductId += 1;
    };
  };

  // Queries
  public query ({ caller }) func getProducts() : async [Product] {
    productMap.values().toArray();
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    let iter = productMap.values();
    let filtered = iter.filter(func(product) { product.category == category });
    filtered.toArray();
  };

  public query ({ caller }) func getFeaturedProducts() : async [Product] {
    let iter = productMap.values();
    let filtered = iter.filter(func(product) { product.featured });
    filtered.toArray();
  };

  public query ({ caller }) func getProductById(id : Nat) : async ?Product {
    productMap.get(id);
  };

  // Updates
  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, phone : Text, message : Text) : async Nat {
    let newMessage : ContactMessage = {
      id = nextMessageId;
      name;
      email;
      phone;
      message;
      timestamp = Time.now();
    };

    messageMap.add(nextMessageId, newMessage);
    nextMessageId += 1;
    newMessage.id;
  };

  public shared ({ caller }) func subscribeNewsletter(email : Text) : async Bool {
    if (newsletterMap.containsKey(email)) { return false };

    let subscriber : NewsletterSubscriber = {
      email;
      timestamp = Time.now();
    };

    newsletterMap.add(email, subscriber);
    true;
  };
};
