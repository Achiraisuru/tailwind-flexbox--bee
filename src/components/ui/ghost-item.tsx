type dimentions = {
  width: string;
  height: string;
  custom: string;
  color: string;
};

const GhostItem = ({ width, height, custom = "", color }: dimentions) => (
  <div
    className={`h-${height} w-${width} ${custom} border-2 border-dashed rounded-lg ${color} m-2 relative z-10`}
  ></div>
);

export default GhostItem;
