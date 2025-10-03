import { numberFormat } from "@/utils/Helper";
import Paginate from "../Paginate";
import { getFetch } from "@/utils/Fetch";

interface TransactionsType {
    id: number,
    order_id: number,
    amount: number,
    status: string,
    created_at: string
}

export default async function Table({ param }: { param: string }) {

    const data = await getFetch(`/transactions?${param}`);

    return (
        <>
            <div className="table-responsive">
                <table className="table align-middle">
                    <thead>
                        <tr>
                            <th>شماره سفارش</th>
                            <th>وضعیت</th>
                            <th>مبلغ</th>
                            <th>تاریخ ایجاد</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.transactions.map((transaction: TransactionsType) => (
                            <tr key={transaction.id}>
                                <td>{transaction.order_id}</td>
                                <td className={transaction.status === 'موفق' ? 'text-success' : 'text-danger'}>{transaction.status}</td>
                                <td className="text-info">{numberFormat(transaction.amount)} تومان</td>
                                <td>{transaction.created_at}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Paginate links={data.meta.links} />
        </>
    );
}