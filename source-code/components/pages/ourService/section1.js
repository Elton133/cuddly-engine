
import Image from 'next/image'
import Link from 'next/link'
export default function Section1() {
	return (
		<>

			<section className="s-we-do tf-spacing-3">
				<div className="tf-container">
					<div className="row">
						<div className="col-lg-12">
							<div className="heading mb-70">
								<p className="s-sub-title mb-15 justify-center">
									<i className="icon-angles-right moveLeftToRight" />
									what we do
								</p>
								<p className="s-title text-center text-anime-style-2">
									Strategic <span>Consulting</span> and Project <span>Management</span> for Every Business Need
								</p>
							</div>
							<div className="feature-group overflow-hidden">
								<div className="box-icon style-8 ">
									<div className="icon">
										<i className="flaticon-team" />
									</div>
									<Link href="/service-details" className="title">
										Project Management
									</Link>
									<span className="line mb-30" />
									<p className="text">
									Our project management solutions are designed to accelerate business outcomes by ensuring every initiative is executed with precision, efficiency, and measurable impact. From planning to delivery, we align resources and strategies to achieve sustainable growth.
									</p>
									<div className="image">
										<Link href="/service-details">
											<Image
												width="0"
												height="0"
												sizes="100vw"
												style={{ width: "100%", height: "100%" }}
												src="/images/section/feature.jpg" data-src="/images/section/feature.jpg" alt="" className="lazyload" />
										</Link>
									</div>
								</div>
								<div className="box-icon style-8 ">
									<div className="icon">
										<i className="flaticon-team" />
									</div>
									<Link href="/service-details" className="title">
									Consulting Strategy
									</Link>
									<span className="line mb-30" />
									<p className="text">
									We craft tailored strategies designed to address the unique challenges and opportunities of each client, ensuring solutions that align with your vision and business goals.
									</p>
									<div className="image">
										<Link href="/service-details">
											<Image
												width="0"
												height="0"
												sizes="100vw"
												style={{ width: "100%", height: "100%" }}
												src="/images/section/servicimage.jpg" data-src="/images/section/feature.jpg" alt="" className="lazyload" />
										</Link>
									</div>
								</div>
								<div className="box-icon style-8 ">
									<div className="icon">
										<i className="flaticon-team" />
									</div>
									<Link href="/service-details" className="title">
										Business Growth & Solutions
									</Link>
									<span className="line mb-30" />
									<p className="text">
										Our business growth and solutions services are built to drive sustainable success for your company. We combine strategic insights with practical execution to unlock opportunities, strengthen operations, and accelerate results.
									</p>
									<div className="image">
										<Link href="/service-details">
											<Image
												width="0"
												height="0"
												sizes="100vw"
												style={{ width: "100%", height: "100%" }}
												src="/images/section/feature.jpg" data-src="/images/section/feature.jpg" alt="" className="lazyload" />
										</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

		</>
	)
}
