
import Image from 'next/image'
import Link from 'next/link'
export default function Section2() {
	return (
		<>

			<section className="s-about-company tf-spacing-2">
				<div className="relative z-5">
					<div className="tf-container">
						<div className="row">
							<div className="col-lg-6">
								<div className="content-section">
									<p className="s-sub-title">
										<i className="icon-angles-right moveLeftToRight" />
										about us
									</p>
									<p className="s-title mb-60 text-anime-wave-right text-clamp-4">
									Empowering businesses to achieve sustainable growth and success.
									</p>
									<ul className="list mb-50">
										<li>
											{/* <p className="font-main-2">
											Who We Are
											</p> */}
											<p className="text">
											At Empire Management Consult, we specialize in providing expert business consultancy and project management solutions. Whether you are a startup looking for guidance or an established company aiming to scale, our tailored strategies help you navigate challenges and unlock opportunities.
											</p>
										</li>
									</ul>
									<Link href="/about-us" className="tf-btn">
										Discover More
										<i className="icon-chevron-right" />
									</Link>
								</div>
							</div>
							<div className="col-lg-5 offset-lg-1">
								<div className="image-wrap">
									<div className="image">
										<Image
											width="0"
											height="0"
											sizes="100vw"
											style={{ width: "100%", height: "auto" }}
											src="/images/section/aboutus.jpg" data-src="/images/section/aboutus.jpg" alt="About Us" className="lazyload tf-animate-2" />
									</div>
									{/* <span className="half-circle item-1 wow rollInRight" />
									<span className="half-circle item-2 wow rollInRight" data-wow-delay="0.5s" /> */}
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="tf-marquee slider-saylo style-2">
					<div className="wrap-marquee">
						<div className="marquee-item">
							<p className="font-main-2 text">
								Empire Management Consult
							</p>
						</div>
						<div className="marquee-item">
							<p className="font-main-2 text">
								Empire Management Consult
							</p>
						</div>
						<div className="marquee-item">
							<p className="font-main-2 text">
								Empire Management Consult
							</p>
						</div>
						<div className="marquee-item">
							<p className="font-main-2 text">
							   Empire Management Consult
							</p>
						</div>
						<div className="marquee-item">
							<p className="font-main-2 text">
								Empire Management Consult
							</p>
						</div>
						<div className="marquee-item">
							<p className="font-main-2 text">
								Empire Management Consult
							</p>
						</div>
						<div className="marquee-item">
							<p className="font-main-2 text">
								Empire Management Consult
							</p>
						</div>
						<div className="marquee-item">
							<p className="font-main-2 text">
								Empire Management Consult
							</p>
						</div>
						<div className="marquee-item">
							<p className="font-main-2 text">
								Empire Management Consult
							</p>
						</div>
						<div className="marquee-item">
							<p className="font-main-2 text">
								Empire Management Consult
							</p>
						</div>
					</div>
				</div>
			</section>

		</>
	)
}
