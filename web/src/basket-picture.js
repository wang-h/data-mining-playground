const groceryShapes={
  "面包":'<path d="M3 27V13C3 5 11 2 17 2s14 3 14 11v14Z" fill="#e9ac5f" stroke="#835126" stroke-width="2"/><path d="M8 11l5-4m1 8 6-6m1 9 5-5" stroke="#fff0d8" stroke-width="2" stroke-linecap="round"/>',
  "牛奶":'<path d="M8 28V9l5-7h11l5 7v19Z" fill="#ebf5ff" stroke="#3571ac" stroke-width="2"/><path d="M8 9h21m-5-7v6" stroke="#3571ac" stroke-width="2"/><path d="M10 15h17v8H10Z" fill="#6c9dcc"/>',
  "鸡蛋":'<path d="M7 19c0-7 4-16 10-16s10 9 10 16a10 10 0 0 1-20 0Z" fill="#f0d8b7" stroke="#a36e41" stroke-width="2"/>',
  "苹果":'<path d="M17 7c-5-4-13-1-13 6 0 7 6 16 11 15l2-1 2 1c5 1 11-8 11-15 0-7-8-10-13-6Z" fill="#da6260" stroke="#983f3f" stroke-width="2"/><path d="M17 8c-1-4 1-7 5-7" fill="none" stroke="#50784a" stroke-width="2"/>'
};

export function basketPicture(items,{left,right,shared=[]}={}) {
  const width=148;
  const goods=items.map((item,i)=>{
    const x=(width-(items.length-1)*33-34)/2+i*33;
    const ring=shared.includes(item)?"#bd761d":item===left?"#27649d":item===right?"#bd761d":"none";
    return `<g transform="translate(${x} 4)">${groceryShapes[item]}
      <path d="M3 32h28" stroke="${ring}" stroke-width="3" stroke-linecap="round"/></g>`;
  }).join("");
  return `<svg class="lecture-one-basket-picture" aria-hidden="true" viewBox="0 0 148 69">${goods}
    <path d="M11 42h126l-10 22H21Z" fill="#e3effa" stroke="#416a90" stroke-width="2"/>
    <path d="M30 49l4 10m16-10 3 10m19-10v10m19-10-3 10m19-10-4 10" fill="none" stroke="#82a3bf" stroke-width="2"/>
  </svg>`;
}
