
import Image from 'next/image'
import Link from 'next/link'
export default function Section2() {
	return (
		<>

			<section className="s-process tf-spacing-1">
				<div className="tf-overlay" />
				<div className="bg-image">
					<div className="rellax" data-rellax-speed="0.3">
						<Image
							width="0"
							height="0"
							sizes="100vw"
							style={{ width: "100%", height: "100%" }}
							src="/images/section/servicimage.jpg" data-src="/images/section/process.jpg" alt="" className="lazyload" />
					</div>
				</div>
				<div className="content-wrap">
					<div className="tf-container">
						<div className="row">
							<div className="col-lg-6">
								<div className="heading mb-50">
									<p className="s-sub-title text-white mb-15">
										<i className="icon-angles-right moveLeftToRight" />
										working process
									</p>
									<p className="s-title text-white text-anime-wave">
									Crafting Your Success with a Clear Roadmap
									</p>
								</div>
								<div className="wg-step-skill ">
									<p className="title font-main-2 mb-30 ">
										Step-by-Step Consulting for Sustainable Growth
									</p>
									<span className="line" />
									 <p className='text-dark'>
										At Empire Management Consult, we follow a structured approach that ensures every client receives tailored strategies, effective execution, and measurable long-term growth.
									 </p>
								</div>
							</div>
							<div className="col-lg-6 ">
								<div className="wg-process mb-10 wow fadeInUp" data-wow-delay="0s">
									<div className="right">
										<div className="step-number">
											<span>
												step 01
											</span>
										</div>
										<Link href="/#" className="name-process font-main-2">
											Discovery &amp; Research
										</Link>
									</div>
									<p className="text">
										Through market research and competitor analysis, we build a solid foundation for informed decision-making.
									</p>
								</div>
								<div className="wg-process mb-10 wow fadeInUp" data-wow-delay="0s">
									<div className="right">
										<div className="step-number">
											<span>
												step 02
											</span>
										</div>
										<Link href="/#" className="name-process font-main-2">
											Strategy Development
										</Link>
									</div>
									<p className="text">
									   Based on insights, we create a customized consulting or project management strategy.
									</p>
								</div>
								<div className="wg-process mb-10 wow fadeInUp" data-wow-delay="0s">
									<div className="right">
										<div className="step-number">
											<span>
												step 03
											</span>
										</div>
										<Link href="/#" className="name-process font-main-2">
											Implementation
										</Link>
									</div>
									<p className="text">
										 From process improvements to project delivery, we focus on creating real impact for your business.
									</p>
								</div>
								<div className="wg-process  wow fadeInUp" data-wow-delay="0s">
									<div className="right">
										<div className="step-number">
											<span>
												step 04
											</span>
										</div>
										<Link href="/#" className="name-process font-main-2">
											Monitoring Support
										</Link>
									</div>
									<p className="text">
										Our consultants provide ongoing support, tracking KPIs and refining strategies to keep your business on the path to long-term success.
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

		</>
	)
}
