import { useHotglue, Widget } from "@hotglue/widget-gamma";
export default function WidgetLauncher({ setTenantIsLinked }: { setTenantIsLinked: (tenantIsLinked: boolean) => void }) {
    const { link } = useHotglue({
      tenantId: 'mrbluesky',
      environmentId: process.env.NEXT_PUBLIC_HOTGLUE_ENV_ID ?? '',
      apiKey: process.env.NEXT_PUBLIC_HOTGLUE_PUBLIC_KEY ?? '',
    });
    
    const handleOpenWidget = () => {
        link({
            tenantId: 'test-lior',
            flowId: process.env.NEXT_PUBLIC_FLOW_ID ?? '',
            connectorId: 'zoho'
        });
      };
    return (
      <div>
        <Widget />
        <button
      className={`
        bg-green-500 
        transition-all duration-100
        shadow-lg
        cursor-pointer 
        text-white 
        px-12 py-2 
        rounded-3xl
        hover:bg-green-500 
        hover:shadow-sm
        disabled:opacity-50`} 
      onClick={handleOpenWidget}>Connect Your Account</button>
    </div>
  );
}