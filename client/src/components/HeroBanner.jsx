// src/components/HeroBanner.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./styles/HeroBanner.css";
import { fetchBanners } from "../services/banners";

const MAX_SLOTS = 3;

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d)) return "";
  return d.toLocaleDateString("vi-VN", { year: "numeric", month: "2-digit", day: "2-digit" });
}

export default function HeroBanner() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await fetchBanners();

        const mapped = (Array.isArray(data) ? data : [])
          .filter((b) => b && b.image_url && b.is_active !== false) // chỉ lấy banner có ảnh & đang active
          .sort((a, b) => {
            const pa = a.position ?? 999, pb = b.position ?? 999;
            if (pa !== pb) return pa - pb;
            return (a.id || 0) - (b.id || 0);
          })
          .slice(0, MAX_SLOTS)
          .map((b) => ({
            id: b.id,
            title: b.title || "",
            image: b.image_url,
            link: b.link_url || "#",
            date: formatDate(b.created_at || b.updated_at),
          }));

        setItems(mapped);
      } catch (e) {
        setErr(e.message || "Không tải được banner");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="hero-banner position-relative text-white">
      {/* Không dùng ảnh nền mặc định nữa; nếu cần, bạn để nền grad/ màu trơn trong CSS */}
      <div className="hero-background" />

      <div className="container-fluid position-relative z-2 py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">
            Thời trang giá sỉ – Nguồn hàng thời trang đa dạng, giá cả cạnh tranh
          </h2>
          <p className="lead">
            Cập nhật liên tục những xu hướng mới nhất, đáp ứng mọi nhu cầu của các shop thời trang.
          </p>
        </div>

        {err && <div className="alert alert-danger">{err}</div>}

        <div className="row g-4">
          {items.map((post) => {
            // Chỉ render khi có image để tránh "cấn" / ảnh trống
            if (!post.image) return null;

            const isExternal = /^https?:\/\//i.test(post.link || "");
            const Wrap = ({ children }) =>
              isExternal ? (
                <a
                  href={post.link}
                  className="hero-card text-white text-decoration-none d-block h-100"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {children}
                </a>
              ) : (
                <Link
                  to={post.link || "#"}
                  className="hero-card text-white text-decoration-none d-block h-100"
                >
                  {children}
                </Link>
              );

            return (
              <div key={post.id} className="col-12 col-md-4">
                <Wrap>
                  <div className="hero-img-wrapper">
                    <img src={post.image} alt={post.title || "banner"} className="hero-img" />
                    {(post.title || post.date) && (
                      <div className="hero-overlay">
                        {post.date && <p className="hero-date">🗓 {post.date}</p>}
                        {post.title && <h5 className="hero-title">{post.title}</h5>}
                      </div>
                    )}
                  </div>
                </Wrap>
              </div>
            );
          })}

          {!loading && items.length === 0 && (
            <div className="col-12 text-center text-muted">Chưa có banner nào.</div>
          )}
        </div>
      </div>
    </div>
  );
}
