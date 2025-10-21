import { useHotglue, Widget, Connections } from "@hotglue/widget";
export default function WidgetLauncher({ setTenantIsLinked }: { setTenantIsLinked: (tenantIsLinked: boolean) => void }) {
    const {openWidget} = useHotglue({
      tenantId: 'mrbluesky',
      environmentId: process.env.NEXT_PUBLIC_HOTGLUE_ENV_ID ?? '',
      apiKey: process.env.NEXT_PUBLIC_HOTGLUE_PUBLIC_KEY ?? '',
    });
    
    const handleOpenWidget = () => {
     openWidget('mrbluesky');
    };
    return (
      <div className="flex flex-col gap-8 px-30">
        <Widget />
        <div className="flex flex-col items-start gap-8 border border-0 border-t-2 border-black rounded-sm p-4">
          <h2 className="text-2xl text-black">Import Your CRM and Accounting Data with the Inline Connections Component</h2>
      <Connections flows={true} filter={{
        flows: ["FElWoODnU", "KeJ5dstJ2"],
        connectors: ["hubspot-beta", "salesforce", "zoho", "quickbooks-desktop", "xero", "dynamics-bc", "intacct"]
      }}/>
      </div>
      <div className="flex flex-col items-start gap-8 border border-0 border-t-2 border-black rounded-sm p-4">
        <h2 className="text-2xl text-black">Or open the widget programmatically as a popup</h2>
        <button
      className={`
        bg-gradient-to-r from-black to-gray-800 
        transition-all duration-100
        shadow-[0_4px_8px_rgba(0,0,0,0.2)]
        text-xl
        cursor-pointer 
        text-white 
        px-12 py-2
        rounded-sm
        active:bg-blue-200
        disabled:opacity-50`} 
        onClick={handleOpenWidget}>Open Widget</button>
      </div>
    </div>
  );
}