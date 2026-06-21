import React from "react";
import { Layout, Typography } from "antd";
import { mockProducts, categories } from "../data/mockData";
import CategorySection from "../components/CategorySection";
import BuildSummary from "../components/BuildSummary";
import { BsCpuFill } from "react-icons/bs";


const { Content } = Layout;
const { Title, Text } = Typography;
const CpuIcon = BsCpuFill as React.ElementType;
const BuilderPage: React.FC = () => {
  return (
    <Layout className="app-layout">
      {/* Top Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="header-logo"><CpuIcon className='cpu-icon'/></span>
            <div>
              <h1 className="header-title">
                Smart Bundle Builder
              </h1>
              <p className="header-sub">
                Build your PC - stay within $1,000
              </p>
            </div>
          </div>
        </div>
      </header>

      <Content className="app-content">
        <div className="content-inner">

          
          {/* Products Column */}
          <main className="products-column" aria-label="Component selector">
            <div className="products-intro">
              <span>Select one component per category <br /> Incompatible parts are
                automatically disabled.</span>
            </div>
            {categories.map((category) => {
              const products = mockProducts.filter(
                (p) => p.category === category
              );
              return (
                <CategorySection
                  key={category}
                  category={category}
                  products={products}
                />
              );
            })}
          </main>

          {/* Sidebar */}
          <div className="sidebar-column">
            <div className="summary-sticky">
              <BuildSummary />
            </div>
          </div>
        </div>
      </Content>
    </Layout>
  );
};

export default BuilderPage;
