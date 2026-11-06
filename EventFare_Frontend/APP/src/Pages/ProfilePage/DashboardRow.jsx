const DashboardRow = ({ icon, title, description, action }) => {
  return (
    <div className="w-full min-h-[9.6vh] mt-[1.6vh] px-[1.76vw] py-[1.6vh] rounded-[0.44rem] border border-[#29292f] bg-[#151519]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[0.56vw]">
          <span className="text-[#f5f52f]">{icon}</span>
          <h3 className="text-[0.92rem] font-medium">{title}</h3>
        </div>
        <span className="text-[0.72rem] text-[#a0a0a8]">{action}</span>
      </div>
      <p className="mt-[1.2vh] text-[0.72rem] text-[#898991]">{description}</p>
    </div>
  );
};

export default DashboardRow;
