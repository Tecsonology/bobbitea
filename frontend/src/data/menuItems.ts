
import type { MenuItem } from "../types/menu";

import coffeeImg from "../assets/categories/coffee.png";
import pizzaImg from "../assets/categories/pizza.png";
import silogImg from "../assets/categories/sillog.png";
import snackImg from "../assets/categories/snacks.png";

export const menuItems: Record<string, MenuItem[]> = {
  coffee_bob: [
    {
      name: "Spanish Latte",
      size: "Medium",
      price: "Med ₱110 | LRG ₱130",
      details: "Espresso-based iced coffee flavor",
      image: coffeeImg,
    },
  ],

  pizza: [
    {
      name: "All Cheese",
      price: "₱135",
      details: "10-inch canteen pizza",
      image: "https://scontent.fmnl8-4.fna.fbcdn.net/v/t39.30808-6/939768255_1656769413130999_7890910995850095729_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeErYWknyJaTcThnxBkPgeJyVOHLYB5MnvlU4ctgHkye-dMKeML4n60DBvP350aHeJrbRWwFSuQgm0uHZcBMu7_u&_nc_ohc=fAXzozxGKnUQ7kNvwEjG-8Q&_nc_oc=AdqQ-WKRXUbqDFlz1wsBOK-ZhSGjR2WHVAzINKthzH0nwxyxeU8H5tTsV5NR9rUbVtv8VRNLdmq-cOoZoezi5OVB&_nc_zt=23&_nc_ht=scontent.fmnl8-4.fna&_nc_gid=bWgSdk3wqA9_2WbEdOMCpw&_nc_ss=7b3a8&oh=00_AQUDWR83Kx7OMIVztCYJPPvtbhDe5tSVC04p_ky6bdCjXQ&oe=6B22DEF8",
    },

    {
      name: "Pepperoni",
      price: "₱135",
      details: "10-inch canteen pizza",
      image: "https://scontent.fmnl4-8.fna.fbcdn.net/v/t39.30808-6/939768431_1650701210404486_2199881606081593055_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFG7L8KHQKNhNVtXIs1ZZ3Eb0gAWHSM0thvSABYdIzS2M0A1PKtQhnKQHrJ3kbEgS8NxjtCNol8l2Q7y-Y9iVOu&_nc_ohc=vcR1y-Q5-dgQ7kNvwGdIhOK&_nc_oc=AdrWEpyGjiTVZwdppemxf0REN39ZSDycUkdUNUZXZODZpQ971isJUXEo6gbLbn3ElFWEcvZC7vOsdVYlSFQfVw1e&_nc_zt=23&_nc_ht=scontent.fmnl4-8.fna&_nc_gid=yB-6kkGWee9hiI3gYBbvYw&_nc_ss=7b3a8&oh=00_AQVFYNzZjb1DGs2QdKEuDG6CC_1GhbvZdIuh_zaid8I0Ig&oe=6B22E628"
    },

    {
      name: "Ham & Cheese",
      price: "₱135",
      details: "10-inch canteen pizza",
      image: "https://scontent.fmnl8-8.fna.fbcdn.net/v/t39.30808-6/939771011_1656769499797657_8218392236035806960_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFjSI5J6nyiW7NtDxsxF2m-C_LTWr3_4foL8tNavf_h-i-jkPq4y-WenPBn1Xp00x4dlncHD9sSCOe_-PqQVR-T&_nc_ohc=Z797L0bMTy0Q7kNvwHsCk6Y&_nc_oc=AdqVbRgyOkrAtIDKLnpjSLSfd-Nu1aBLLFufW5BTnCatFWUcK9YC7yOpuKy7iGUOwPIS292yZzeRovLdtT44xaNG&_nc_zt=23&_nc_ht=scontent.fmnl8-8.fna&_nc_gid=9h2zfCV5yxYZqSr6QpgvhA&_nc_ss=7b3a8&oh=00_AQVh156knjWtt2ry3BiVReAPXpzPKwBcCkAKuFirfCrGnw&oe=6B22EDB1"
    },

    {
      name: "Hawaiian",
      price: "₱135",
      details: "10-inch canteen pizza",
      image: "https://scontent.fmnl8-8.fna.fbcdn.net/v/t39.30808-6/939720856_1656769569797650_2018379740124661522_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeF9yGMv21FLGNBHhAwrly1NTl76UlPmZIpOXvpSU-ZkioGspMWhrq75Tyeq0RTT6kyKVnXeMld2vI7dWHrEHTQN&_nc_ohc=MAij12GoRZcQ7kNvwEOZCOo&_nc_oc=Ado4qG8Cj7O8gzMnCMAwFj0fXhToSczKq7fEeIciVUHbdxtlJYhlGdrwxzkvPT_2Ss2okV10Gwk22lcT01omuTzf&_nc_zt=23&_nc_ht=scontent.fmnl8-8.fna&_nc_gid=uD6ml9jKLcM66DS9NDj0fQ&_nc_ss=7b3a8&oh=00_AQWEZYd7GiHHa0J_CDOE-X96hvCBIjvv82qu0WEBrYnsrw&oe=6B2311DE"
    },

    {
      name: "Tropical Bacon",
      price: "₱135",
      details: "10-inch canteen pizza",
      image: "https://scontent.fmnl9-3.fna.fbcdn.net/v/t39.30808-6/939674409_1656769629797644_4284991667898174139_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFsp2LoOdnPfVxIsfgxtn7U5HcrPYa57wTkdys9hrnvBFU1_l6HbP02HzIYM-_37_hetwCjc3Hx9Ij1PqNDcvny&_nc_ohc=X7sf-QJllsUQ7kNvwEKbTyJ&_nc_oc=Adoz19G763TFhxTLFwEBa0slD5RinakRVbLZLwMqOe-9YqRR-_2CEwqn_j19x3DgPyPRBKESMTOB29t9d2_LNEZQ&_nc_zt=23&_nc_ht=scontent.fmnl9-3.fna&_nc_gid=u5KyUPEC76rOO38lhCBj_g&_nc_ss=7b3a8&oh=00_AQWElhleBHuvjCkDFf1VbmS22upqOm_j38AC2uSly3t36A&oe=6B22FD43"
    },

    {
      name: "Beef/Ham w/Mushroom",
      price: "₱135",
      details: "10-inch canteen pizza",
      image: "https://scontent.fmnl9-5.fna.fbcdn.net/v/t39.30808-6/939604583_1650701057071168_1146892970214711895_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGizB-saiyHiCzLiQhUir9355B_sWCp2fPnkH-xYKnZ83vrhV_c86rTRJ36naxzbkXJLURoBKLZt_07zJXn65RC&_nc_ohc=eWjVwu3POsYQ7kNvwE1Za1R&_nc_oc=AdqBsJHbd4vRNYJWoLrZQmHqBiipujGwFitmnrSi3J08LCy10bZkMv0KqNgzNrNNn9ntx2IqHov9f9ebrHAt_j0U&_nc_zt=23&_nc_ht=scontent.fmnl9-5.fna&_nc_gid=YEmDrMv5c-tv3pMTgOboRQ&_nc_ss=7b3a8&oh=00_AQV8_F2SkfZHLf_pGnBy_kCSUZQL1vKBGnJAqGev0wbNHA&oe=6B230C36"
    },

    {
      name: "Supreme",
      price: "₱135",
      details: "10-inch canteen pizza",
      image: "https://scontent.fmnl25-2.fna.fbcdn.net/v/t39.30808-6/939767827_1650700800404527_7194644929837690097_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEsYYc_QMOeYDo4fVnpCfX323mYSZpXlgnbeZhJmleWCQkoJme30ud_QNsWOP3XJo5tPBrFFQLTaeo63EpVFs3R&_nc_ohc=ZjKF6iN79JoQ7kNvwEGKDVl&_nc_oc=AdpW91NoWdLnIlhid1qEGT_FTukZWzxqJMVqRyLH1Aa9NsYcxgV2cu0GyDKacRYDz1KVT9uHEz7uN3eD-o0r_sY2&_nc_zt=23&_nc_ht=scontent.fmnl25-2.fna&_nc_gid=pf_jWws5kB5Jna8PCspFDA&_nc_ss=7b3a8&oh=00_AQWoQ7nQEKs2pnpNE4vIam8OrozHZdQNTfSPaqwbhtOmkA&oe=6B2315C4"
    },
    
    
  ],

  silog_meals: [
    {
      name: "Tapsilog",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl4-5.fna.fbcdn.net/v/t39.30808-6/932171882_1638090471665560_7804981354739640276_n.jpg?stp=dst-jpg_tt6&cstp=mx1452x1517&ctp=s1452x1517&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeF79BtV4SdzezTYYQpBzBlOH03CDo4z1PEfTcIOjjPU8XyiwKjnRBSCV6xXoz8jRLm0bV7SzsKbc0xFnL9Qih4y&_nc_ohc=uUJucnHalQoQ7kNvwEXMQmV&_nc_oc=Ado2rc8Ie5KSzOUGvFjqUi4aXm4Mjles4crni8fI71l5otfR3_75qURM8KBbblInO_j5adY8yjwBaPdcu4lUhPKV&_nc_zt=23&_nc_ht=scontent.fmnl4-5.fna&_nc_gid=vdWlBN4am4BFp2Wh9sK65A&_nc_ss=7b3a8&oh=00_AQVJ7sZxbhEjFLXoDBrDRFIXe8aMNgxZebFXrudZm0wwSA&oe=6B23090B"

    },

     {
      name: "Nugget Silog",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl8-4.fna.fbcdn.net/v/t39.30808-6/932189279_1638090374998903_5747260963377218275_n.jpg?stp=dst-jpg_tt6&cstp=mx1435x1498&ctp=s1435x1498&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFKkvrCPslvNyjWecLtXK6_xwvYcqOR2MHHC9hyo5HYwapOqIktQ7EwOFanjK_vO2uCY5FSp42qI4j7XUZPFZv8&_nc_ohc=y6_VunpDe3EQ7kNvwFKFd12&_nc_oc=AdoV8KwSY9BrjLGQIrtivgQ0jui-eOSZCSeY1bq2EQTdjpdlOkMbAmjAPuUUzU-ebZYbDgA4_M58uK9BDMC-qn5e&_nc_zt=23&_nc_ht=scontent.fmnl8-4.fna&_nc_gid=vIPmlo9-mNEdBdXg5wIiGA&_nc_ss=7b3a8&oh=00_AQUO_AmLKPQZjkNK020Y8q1haRy_12XO3ymn7JinTk_PXw&oe=6B22EA3E"

    },

    {
      name: "Cheesedog Silog",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl25-1.fna.fbcdn.net/v/t39.30808-6/939739462_1655631893244751_8197323341896044371_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeE-iDMDADpXPCABUCD2KaDqeyYMKvcQjiZ7Jgwq9xCOJmE_L1oL9321KQIqvqKhCWriF0WCFyUO_Kq-Bz-_BrWe&_nc_ohc=6H5mw4uWor4Q7kNvwElWKcs&_nc_oc=Adp042lT2mSXPl4hMiziY7Vpg6RAt8GUvClFulLM_pGuChPANtJ0B7x74Jtgr2YVOyDGkujyzJVAdOx1Rr2K2M__&_nc_zt=23&_nc_ht=scontent.fmnl25-1.fna&_nc_gid=OkOPyShTz3ORXRwtXWpS-g&_nc_ss=7b3a8&oh=00_AQWyXC0SwLg7cB4b5fksSAhoSK83HA08xdur5e57_Tw6vQ&oe=6B230059",
    },

    {
      name: "Bacon Silog",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl25-4.fna.fbcdn.net/v/t39.30808-6/939706022_1655631799911427_172256242875047124_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeG8uti-ka49GqO_onzjLWkorMb7s2wZVuysxvuzbBlW7MrvQWz1UKLv151M14vUEOImb4IdtKfTERjVqKfQx-3j&_nc_ohc=bxYGhBLdhUQQ7kNvwGjhbN9&_nc_oc=AdrV3AIKEzSViHHs6Eyg4YKpD553hX9VO2MjRzGuWE9Gm2HHB7IeXyJJPsOSW5OVyv4Gq_aVktSvHDRWfAloL0HK&_nc_zt=23&_nc_ht=scontent.fmnl25-4.fna&_nc_gid=vwni-ka4vpwVL4g7BNuh-A&_nc_ss=7b3a8&oh=00_AQUfJl-G4IzqzGdJzQkIf3THlPm7hNKfL2im3sSZ9eTG2Q&oe=6B22EE63"
    },

    {
      name: "Spam Silog",
      price: "₱40",
      details: "Served with rice and egg",
      image:"https://scontent.fmnl8-5.fna.fbcdn.net/v/t39.30808-6/920959314_1635249658616308_8893202293746104403_n.jpg?stp=dst-jpg_tt6&cstp=mx1402x1122&ctp=s1402x1122&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFNSkSXoF3OlWEIs__FN4eLYt6E6HoYdchi3oToehh1yFI9qubKHTK0nwHVQ7P96HbAZk05gRlLj8qYViqzJWYL&_nc_ohc=73jhN5XPG0gQ7kNvwFffz0x&_nc_oc=AdoqicJkAMbS8amd9uWAJaOgkx9XmBmcMr2Yf_-_Cqw8raA6SzUzmODQrq5bYclht8OHl1KIGOA47BFBF78jo-K1&_nc_zt=23&_nc_ht=scontent.fmnl8-5.fna&_nc_gid=eGaj0UwElY2ojk71u0dEtQ&_nc_ss=7b3a8&oh=00_AQX16Vmj1zYSQ_5SuvrNzh3aZWmAG_TBqrS2EzGEp64nLw&oe=6B23142D"
    },

    {
      name: "Chicken Fillet Silog",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl9-6.fna.fbcdn.net/v/t39.30808-6/939705139_1655631726578101_5944666436881962196_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHnY4T9NjizdDvBsiIXINxTStx55wBqletK3HnnAGqV6zMrCAi3t7J6ueY2kLnKEGS6x7NbVQEuolIne093Xo9Y&_nc_ohc=zadsICfKIRgQ7kNvwGXmZR-&_nc_oc=AdriJSyU_FFAT3d8Va4wPpIreGWAMM3QujjNd0NVyjN8Sq9sgXptP0M_MXsTkrZiln8mzZcUQ1c3tL6PD9n6w5ah&_nc_zt=23&_nc_ht=scontent.fmnl9-6.fna&_nc_gid=3Felt-ZRl41MS83GwIt8Tg&_nc_ss=7b3a8&oh=00_AQVamQ6CyPiMHzAmK2QUiRcAs5SC9GdRSCA75JbmTIT5yQ&oe=6B22ED4B"
    } ,

    {
      name: "Cornedbeef Silog",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl4-6.fna.fbcdn.net/v/t39.30808-6/927438059_1635249601949647_6078186759515736589_n.jpg?stp=dst-jpg_tt6&cstp=mx1375x1144&ctp=s1375x1144&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEi36BbakJZEb4KECSN5fYB5eZh-bcw3jPl5mH5tzDeM9gdZ5Hf36Y1XLD4fNifUhe-tyJboQp9Wilmv9so9-DL&_nc_ohc=rtMt4vNznsUQ7kNvwHkfjmR&_nc_oc=AdrtD6IZgIUV2yH5SL_RID54BlBizTF0AaYNI-tIv8Aul39OLmppmXfXBK4BEcE1THLU14uZwKefrE_4TLsn0tJR&_nc_zt=23&_nc_ht=scontent.fmnl4-6.fna&_nc_gid=rYDBoEL9qsDoCWLA9013QA&_nc_ss=7b3a8&oh=00_AQW80cBPQJfCzoF2A7vxI6E0gzPOo42IJkSwZdbxDxX85Q&oe=6B22F4C4"
    } 
  ],

  snacks: [
    {
      name: "Overload Fries",
      price: "₱130",
      details: "Loaded fries",
      image: snackImg,
    },
  ],

  fruitSoda: [
    {
      name: "Mango Soda",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl9-4.fna.fbcdn.net/v/t39.30808-6/939720020_1656768196464454_471396054866259394_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1223x2048&ctp=s1223x2048&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHZEc4tnVobjATkPG1piTGnrPAK0Y8JZZus8ArRjwllm913cbUfDlbZGTylfZrp9yJSF4vfGg5z7cSvsTOYouQN&_nc_ohc=ITXmPxAzomIQ7kNvwFA-9ZL&_nc_oc=Adqd8Da5DJaI1RIRSGu_5iFevkPC2dGhWHJzkst680IeKfZn9-ZFRvqqN9o8zzu1c7wpxzkuIBowOppKYZwaQHNw&_nc_zt=23&_nc_ht=scontent.fmnl9-4.fna&_nc_gid=jjRr5r-SSVpEpHUi2GIjyg&_nc_ss=7b3a8&oh=00_AQWtU5QQOFuGlFCsDkcJH8uwxfCKAkf3uhsJAUeUcPUGZw&oe=6B230875",
    },

    {
      name: "Blueberry Yakult",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl25-2.fna.fbcdn.net/v/t39.30808-6/939741191_1656768149797792_2647197565995316856_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEXyPTkcHw-QXTV_G05lFCwA7p1weUdEpcDunXB5R0Sl3YshP80jxL4M3s7yhR8hJuzB5vyEjVpR4uCf-63vf5n&_nc_ohc=1twyxTJKMMcQ7kNvwG7YE9w&_nc_oc=AdrkP_Nf_aSegt4oFmpG4kU7iN1JhqRYPYDrja9WLuhcLtDaPsIX1fS2W6v_6D1eJRW9O0SbEfT9wXEl16w3OTgF&_nc_zt=23&_nc_ht=scontent.fmnl25-2.fna&_nc_gid=OXDtX3s4hRz2nozwHe9krQ&_nc_ss=7b3a8&oh=00_AQVlZyWk5b-4II4VtPbrGr1BqjjWvTywEL6V2YpZgspNpg&oe=6B22F834"
    },

    {
      name: "Lychee Yakult",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl8-1.fna.fbcdn.net/v/t39.30808-6/939673271_1656768079797799_990252748639575924_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1951x2048&ctp=s1951x2048&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHxf01NYYYKkUM-5XB38CL_Iy2_q17GOSQjLb-rXsY5JCb8ei5QTXXnSoMrbv0qBy8CmYNszYXyzCifU0dYl-Jd&_nc_ohc=QSMRgFsEvEgQ7kNvwFLbnS4&_nc_oc=Adr-PnZ-40RT0ageORdlATeaX_DZ6BcHzBkUQwFPrLHJ0lF9a-WCMzT1U0ve6cB_O7gefuu-MsIrUGHF2a04mEIK&_nc_zt=23&_nc_ht=scontent.fmnl8-1.fna&_nc_gid=qklG1zJMhB6busZaU6JysA&_nc_ss=7b3a8&oh=00_AQXU8LAiT_3XW91VPkxtpIWdyf_mSqKHS0pUla8OjTQt1A&oe=6B230B9E"
    },

    {
      name: "Mango Soda",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl9-4.fna.fbcdn.net/v/t39.30808-6/939720020_1656768196464454_471396054866259394_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1223x2048&ctp=s1223x2048&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHZEc4tnVobjATkPG1piTGnrPAK0Y8JZZus8ArRjwllm913cbUfDlbZGTylfZrp9yJSF4vfGg5z7cSvsTOYouQN&_nc_ohc=ITXmPxAzomIQ7kNvwFA-9ZL&_nc_oc=Adqd8Da5DJaI1RIRSGu_5iFevkPC2dGhWHJzkst680IeKfZn9-ZFRvqqN9o8zzu1c7wpxzkuIBowOppKYZwaQHNw&_nc_zt=23&_nc_ht=scontent.fmnl9-4.fna&_nc_gid=jjRr5r-SSVpEpHUi2GIjyg&_nc_ss=7b3a8&oh=00_AQWtU5QQOFuGlFCsDkcJH8uwxfCKAkf3uhsJAUeUcPUGZw&oe=6B230875",
    },
  ],
  frappucino: [],
  milkshake: [
    {
      name: "Java Milkshake",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl4-6.fna.fbcdn.net/v/t39.30808-6/939770382_1654379913369949_2324870513483533276_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1325x2048&ctp=s1325x2048&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeExjbyD_f9LT9-RDmD8jRtWIusPTwxXM8oi6w9PDFczyv175mSMn8UfCz_TWlMrHBkruZKh8NKjT9uK0KLAOLvv&_nc_ohc=RYfC5dZBTAoQ7kNvwFUbY4i&_nc_oc=AdoOaD_TIFE0uxHTGcGIAsk6Zc8ls1AKt9wcZMuW66pt0wkQAFrtZnDMtRbwVefwTU4NcnrmyXpBXDH28JYuADZj&_nc_zt=23&_nc_ht=scontent.fmnl4-6.fna&_nc_gid=Kll9oSiLcFK6qjgM1VDMiQ&_nc_ss=7b3a8&oh=00_AQVS6mPbR5sdJ6-A0hnvZ5oCwcomBsAgi6xOqjKVUnTPXA&oe=6B230767"
    },

    {
      name: "Milo Dino Milkshake",
      price: "₱40",
      details: "Served with rice and egg",
      image: "https://scontent.fmnl25-7.fna.fbcdn.net/v/t39.30808-6/939673640_1654379716703302_2143727520515994332_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1175x2048&ctp=s1175x2048&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEdsFzNb7ML5ftDs6YAVomfQ2TXDGptD3JDZNcMam0Pci4J8kDoYgX2x4rzBRUEHQisDZriT3dD6-Jt6U1K2jlm&_nc_ohc=Vwn7AxCflscQ7kNvwH4nfop&_nc_oc=Adrpq3LpBjFdCaWywIrLyFp9UI_tjHSyEaXuHnJD-O3mf0vd7xtUhcIUYGpWre7XWynjyq0sdq_FF3CKSpQAyFmN&_nc_zt=23&_nc_ht=scontent.fmnl25-7.fna&_nc_gid=TKWyiPBA5k3VTrhY867Ivg&_nc_ss=7b3a8&oh=00_AQWtji5xZIIU1TsW0hjd3YP_4Mxu4Q7PkSFmqGEHp41VJw&oe=6B23170E"
    },

    


  ],
  mango_graham: [],
  hot_tsoskolate: [],
};
