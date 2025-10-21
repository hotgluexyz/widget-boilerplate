'use client'

import WidgetLauncher from "./widgetLauncher";
import GraphView from "./GraphView";
import { useState } from "react";

export default function Home() {
  const [tenantIsLinked, setTenantIsLinked] = useState(false)
  return (
  
    <div className={`
      flex flex-col items-center gap-8
      h-full py-20
      `}>
      <h1 className="text-3xl font-bold text-black">Hotglue Widget Demo</h1>
      {/* <GraphView tenantIsLinked={tenantIsLinked} /> */}
      <WidgetLauncher setTenantIsLinked={setTenantIsLinked} />
    </div>
  );
}
