import Link from "next/link"

export default function Section6() {
	return (
		<>

			<section className="s-contact tf-spacing-3">
				<div className="tf-container ">
					<div className="row">
						<div className="col-lg-12">
							<div className="content-wrap">
								<div className="content-left">
									<p className="s-sub-title">
										<i className="icon-angles-right moveLeftToRight" />
										need consultation?
									</p>
									<p className="s-title text-anime-wave">
										Let’s build your path to growth
									</p>
									<ul className="list">
										<li className="wow fadeInUp" data-wow-delay="0s">
											<p className="cap">📍 Business Address</p>
											<p className="infor">
													55 East 10th Street,
											    East Cantonments,
												 Accra, Ghana
											</p>
										</li>
										<li className="wow fadeInUp" data-wow-delay="0.1s">
											<p className="cap">📞 Contact Us</p>
																		<p className="infor">
												<Link 
												href="mailto:info@empiremanagementconsult.com" 
												className="bg-red-600 text-danger px-3 py-1 rounded-md hover:bg-blue-700 transition"
												>
												info@empiremanagementconsult.com
												</Link>

												 <br />
												+233 (0) 55 123 4567
											</p>
										</li>
									</ul>
								</div>
								<div className="content-right">
									<p className="title mb-30 text-center font-main-2">
										Fill in your details and we’ll be in touch.
									</p>
									<form action="#" className="form-contact style-3">
										<div className="cols mb-20">
											<fieldset>
												<input type="text" placeholder="Full Name" required />
											</fieldset>
											<fieldset>
												<input type="text" placeholder="Phone Number" required />
											</fieldset>
										</div>
										<div className="cols mb-20">
											<fieldset>
												<input type="email" placeholder="Email" required />
											</fieldset>
											<fieldset>
												<input type="text" placeholder="Subject" required />
											</fieldset>
										</div>
										<div className="cols mb-20">
											<fieldset>
												<textarea className="h-100px" placeholder="Write message" />
											</fieldset>
										</div>
										<button type="submit" className="tf-btn full text-anime-style-1">
											Get Consultation
											<i className="icon-chevron-right" />
										</button>
									</form>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

		</>
	)
}
