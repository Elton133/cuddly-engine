
import Link from 'next/link'
export default function Section4() {
	return (
		<>

			<section className="s-solution tf-spacing-1">
				<div className="mb-70">
					<div className="tf-container">
						<div className="row">
							<div className="col-lg-8">
								<div className="content">
									<p className="s-title text-white text-anime-wave">
									  We help Guide Businesses,and Empower Growth
									</p>
									<p className="text text-white">
								     Behind every successful project is a team of dedicated professionals. At Empire Management Consult, our consultants, project managers, and advisors bring together years of expertise to help businesses grow and succeed.
									</p>
								</div>
							</div>
							{/* <div className="col-lg-4">
								<div className="content-right">
									<div className="wg-curve-text tf-animate__box-2 animate__slow">
										<div className="icon">
											<i className="flaticon-rocket" />
										</div>
										<div className="text-rotate">
											<div className="circle">
												<div id="circularText" className="text" />
											</div>
										</div>
									</div>
								</div>
							</div> */}
						</div>
					</div>
				</div>
				<div className="tf-container w-1780">
					<div className="row">
						<div className="col-lg-4">
							<div className="wg-feature-item tf-hover-icon">
								<div className="icon-item hover-icon">
									<i className="flaticon-target" />
								</div>
								<p className="title font-main-2 fw-7">
									<Link href="/our-service">
										Consulting Strategy
									</Link>
								</p>
								<p className="text">
								   We craft tailored strategies designed to address the unique challenges and opportunities of each client, ensuring solutions that align with your vision and business goals.
								</p>
								<span className="line mb-40" />
								<ul className="benefit-list style-3">
									<li>
										<div className="icon">
											<i className="icon-star-of-life" />
										</div>
										<p>
											<Link href="/service-details">
												Data-Driven Insights
											</Link>
										</p>
									</li>
									<li>
										<div className="icon">
											<i className="icon-star-of-life" />
										</div>
										<p>
											<Link href="/service-details">
												Scalability and Flexibility
											</Link>
										</p>
									</li>
									<li>
										<div className="icon">
											<i className="icon-star-of-life" />
										</div>
										<p>
											<Link href="/service-details">
												Goal-Oriented Planning
											</Link>
										</p>
									</li>
								</ul>
							</div>
						</div>
						<div className="col-lg-4">
							<div className="wg-feature-item style-2 tf-hover-icon">
								<div className="icon-item hover-icon">
									<i className="flaticon-rocket" />
								</div>
								<p className="title font-main-2 fw-7">
									<Link href="/our-service-02">
										Business Growth &amp; Solutions
									</Link>
								</p>
								<p className="text">
									Our business growth and solutions services are built to drive sustainable success for your company. We combine strategic insights with practical execution to unlock opportunities, strengthen operations, and accelerate results.
								</p>
								<span className="line mb-40" />
								<ul className="benefit-list style-3">
									<li>
										<div className="icon">
											<i className="icon-star-of-life" />
										</div>
										<p>
											<Link href="/service-details">
												Market Opportunity Identification
											</Link>
										</p>
									</li>
									<li>
										<div className="icon">
											<i className="icon-star-of-life" />
										</div>
										<p>
											<Link href="/service-details">
												Customer-Centric Approach
											</Link>
										</p>
									</li>
									<li>
										<div className="icon">
											<i className="icon-star-of-life" />
										</div>
										<p>
											<Link href="/service-details">
												Performance Tracking
											</Link>
										</p>
									</li>
								</ul>
							</div>
						</div>
						<div className="col-lg-4">
							<div className="wg-feature-item last style-3 tf-hover-icon">
								<div className="icon-item hover-icon">
									<i className="flaticon-megaphone" />
								</div>
								<p className="title font-main-2 fw-7">
									<Link href="/our-service" className="text-white hover-text-main-yellow">
										Project Management
									</Link>
								</p>
								<p className="text">
									Our project management solutions are designed to accelerate business outcomes by ensuring every initiative is executed with precision, efficiency, and measurable impact. From planning to delivery, we align resources and strategies to achieve sustainable growth.
								</p>
								<span className="line mb-40" />
								<ul className="benefit-list style-3">
									<li>
										<div className="icon">
											<i className="icon-star-of-life" />
										</div>
										<p>
											<Link href="/service-details" className="text-white hover-text-main-yellow">
												Strategic Planning & Execution
											</Link>
										</p>
									</li>
									<li>
										<div className="icon">
											<i className="icon-star-of-life" />
										</div>
										<p>
											<Link href="/service-details" className="text-white hover-text-main-yellow">
												Risk Management & Mitigation
											</Link>
										</p>
									</li>
									<li>
										<div className="icon">
											<i className="icon-star-of-life" />
										</div>
										<p>
											<Link href="/service-details" className="text-white hover-text-main-yellow">
												End-to-End Delivery
											</Link>
										</p>
									</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</section>

		</>
	)
}
