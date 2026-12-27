import { Check, Clock, Loader2, PackageOpen } from "lucide-react";
import {
  useGetUserCompletedProductsQuery,
  useGetUserUncompletedProductsQuery,
} from "@/store/api/user/userApi";
import { useState } from "react";
import { Link } from "react-router-dom";

interface Product {
  _id: string;
  productId: number;
  status: string;
  name: string;
  price: number;
  commission: number;
  salePrice: number;
  introduction: string;
  poster: string;
  isAdminAssigned: boolean;
  createdAt: string;
  updatedAt: string;
}

const OrderRecord = () => {
  const userId = localStorage.getItem("userId");
  const [activeTab, setActiveTab] = useState<"completed" | "uncompleted">(
    "completed"
  );

  const completedQuery = useGetUserCompletedProductsQuery(Number(userId), {
    skip: !userId || activeTab !== "completed",
  });

  const uncompletedQuery = useGetUserUncompletedProductsQuery(Number(userId), {
    skip: !userId || activeTab !== "uncompleted",
  });

  const { data, isLoading, error } =
    activeTab === "completed" ? completedQuery : uncompletedQuery;

  const formatPrice = (price: number) => {
    return price.toFixed(2);
  };

  if (!userId) {
    return (
      <div className="min-h-[75vh] bg-white flex items-center justify-center px-6">
        <div className="text-center max-w-[280px]">
          <p className="text-[10px] tracking-[0.22em] uppercase text-luxury-muted mb-2">
            Atelier Archive
          </p>
          <p className="text-[14px] text-luxury-ink mb-5">
            Please sign in to view your order records.
          </p>
          <Link
            to="/login"
            className="inline-block px-8 py-2.5 bg-luxury-ink text-white text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#222222] transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const products = data?.data || [];

  return (
    <div className="min-h-screen bg-white text-luxury-ink pb-14">
      <div className="max-w-[500px] mx-auto">
        {/* Editorial Header */}
        <section className="px-5 pt-8 pb-5 text-center border-b border-luxury-border">
          <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-2">
            Records
          </p>
          <h1 className="text-[24px] leading-[1.2] tracking-[0.08em] font-light uppercase text-luxury-ink">
            Order Archive
          </h1>
        </section>

        {/* Hairline Tabs */}
        <div className="flex bg-white border-b border-luxury-border sticky top-16 z-20">
          <button
            type="button"
            onClick={() => setActiveTab("completed")}
            className={`flex-1 py-4 text-center text-[11px] tracking-[0.2em] uppercase transition-colors relative cursor-pointer ${
              activeTab === "completed"
                ? "text-luxury-ink font-medium"
                : "text-luxury-muted hover:text-luxury-ink"
            }`}
          >
            Completed
            {activeTab === "completed" && (
              <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-luxury-ink" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("uncompleted")}
            className={`flex-1 py-4 text-center text-[11px] tracking-[0.2em] uppercase transition-colors relative cursor-pointer ${
              activeTab === "uncompleted"
                ? "text-luxury-ink font-medium"
                : "text-luxury-muted hover:text-luxury-ink"
            }`}
          >
            Uncompleted
            {activeTab === "uncompleted" && (
              <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-luxury-ink" />
            )}
          </button>
        </div>

        {/* Content */}
        <div className="px-5 pt-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center pt-20 gap-3">
              <Loader2
                className="h-6 w-6 animate-spin text-luxury-ink"
                strokeWidth={1.3}
              />
              <p className="text-[10px] tracking-[0.2em] uppercase text-luxury-muted">
                Loading Records
              </p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center pt-20 text-center">
              <p className="text-[12px] tracking-[0.06em] text-[#7A1F2B]">
                Failed to load orders. Please try again.
              </p>
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center pt-20 pb-10 text-center">
              <div className="w-14 h-14 border border-luxury-border bg-[#FAFAFA] flex items-center justify-center mb-4">
                <PackageOpen
                  className="w-6 h-6 text-luxury-muted"
                  strokeWidth={1.2}
                />
              </div>
              <p className="text-[12px] tracking-[0.16em] uppercase text-luxury-ink font-medium">
                No {activeTab} orders
              </p>
              <p className="text-[12px] text-luxury-muted max-w-[230px] mt-1.5 leading-relaxed">
                When you have {activeTab} orders, they will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {products.map((product: Product, index: number) => {
                const isCompleted = activeTab === "completed";

                return (
                  <article
                    key={`${product._id}-${index}`}
                    className="bg-white border border-luxury-border overflow-hidden"
                  >
                    {/* Card Top Metadata */}
                    <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-luxury-border/70">
                      <div className="flex items-center gap-1.5">
                        {isCompleted ? (
                          <Check
                            className="w-3.5 h-3.5 text-luxury-ink"
                            strokeWidth={1.6}
                          />
                        ) : (
                          <Clock
                            className="w-3.5 h-3.5 text-[#7A1F2B]"
                            strokeWidth={1.5}
                          />
                        )}
                        <span
                          className={`text-[9.5px] tracking-[0.2em] uppercase font-medium ${
                            isCompleted ? "text-luxury-ink" : "text-[#7A1F2B]"
                          }`}
                        >
                          {isCompleted ? "Completed" : "Pending"} · De Beers
                        </span>
                      </div>
                      <span className="text-[9.5px] tracking-[0.14em] uppercase text-luxury-muted">
                        Ref: {product.productId}
                      </span>
                    </div>

                    {/* Product Title */}
                    <div className="px-5 pt-4 pb-3">
                      <h3 className="text-[16px] font-normal tracking-[0.02em] text-luxury-ink leading-snug">
                        {product.name}
                      </h3>
                    </div>

                    {/* Product Image Frame */}
                    <div className="px-5">
                      <div className="w-full h-48 bg-[#F7F7F7] overflow-hidden group flex items-center justify-center">
                        <img
                          src={product.poster}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Details Table */}
                    <div className="px-5 pt-4 pb-5">
                      {product.introduction && (
                        <div className="flex justify-between items-start gap-4 text-[11.5px] pb-3 mb-3 border-b border-luxury-border/70">
                          <span className="text-luxury-muted tracking-[0.08em] uppercase text-[10px] shrink-0 pt-0.5">
                            Details
                          </span>
                          <span className="text-luxury-ink/80 text-right line-clamp-2 italic">
                            {product.introduction}
                          </span>
                        </div>
                      )}

                      <div className="bg-[#FAFAFA] border border-luxury-border/80 p-3.5 space-y-2">
                        <div className="flex justify-between items-center text-[12px]">
                          <span className="text-luxury-muted">Unit Price</span>
                          <span className="text-luxury-ink font-normal tracking-[0.02em]">
                            ৳{formatPrice(product.price)}
                          </span>
                        </div>

                        <div className="flex justify-between items-center text-[12px]">
                          <span className="text-luxury-muted">Commission</span>
                          <span className="text-[#1F5E3B] font-medium tracking-[0.02em]">
                            +৳{formatPrice(product.commission)}
                          </span>
                        </div>

                        <div className="flex justify-between items-center pt-2.5 mt-1 border-t border-luxury-border">
                          <span className="text-[10.5px] tracking-[0.16em] uppercase text-luxury-ink font-medium">
                            Total Return
                          </span>
                          <span className="text-[17px] font-normal tracking-[0.02em] text-luxury-ink">
                            ৳{formatPrice(product.salePrice)}
                          </span>
                        </div>
                      </div>

                      {/* Status Action */}
                      <button
                        type="button"
                        disabled={isCompleted}
                        className={`w-full mt-4 py-3 text-[11px] tracking-[0.2em] uppercase font-medium transition-colors ${
                          isCompleted
                            ? "bg-[#F7F7F7] text-luxury-muted border border-luxury-border cursor-not-allowed"
                            : "bg-luxury-ink text-white hover:bg-[#222222] cursor-pointer"
                        }`}
                      >
                        {isCompleted ? "Completed" : "Uncompleted Order"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderRecord;
