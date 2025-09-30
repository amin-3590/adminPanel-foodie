import Charts from "@/components/Charts";
import { getFetch } from "@/utils/Fetch";

export default async function Home() {
  const chart = await getFetch('/transactions/chart')

  return (
    <>
      <div
        className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h4 className="fw-bold">داشبورد</h4>
      </div>

      <Charts chart={chart} />
    </>
  );
}
